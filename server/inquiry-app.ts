import express, { type ErrorRequestHandler } from "express";
import { inquirySchema } from "../shared/inquiry";
import { MailUnavailable, sendInquiry } from "./inquiry";

const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { limit: number; expires: number }>();
let cleanupAfter = 0;

function allowInquiry(ip: string) {
  const now = Date.now();
  if (now >= cleanupAfter) {
    for (const [key, entry] of attempts)
      if (entry.expires <= now) attempts.delete(key);
    cleanupAfter = now + 60_000;
  }
  let entry = attempts.get(ip);
  if (!entry || entry.expires <= now) {
    if (!entry && attempts.size >= 10_000) return false;
    entry = { limit: 5, expires: now + windowMs };
    attempts.set(ip, entry);
  }
  if (entry.limit < 1) return false;
  entry.limit -= 1;
  return true;
}

const app = express();
app.disable("x-powered-by");
if (process.env.VERCEL) app.set("trust proxy", 1);

app.all("/api/inquiries", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  res.set("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res
      .set("Allow", "POST")
      .status(405)
      .json({ error: "Use POST for inquiries." });
    return;
  }
  if (req.get("Sec-Fetch-Site") === "cross-site") {
    res
      .status(403)
      .json({ error: "Submit inquiries from the Janelix Tech website." });
    return;
  }
  if (!req.is("application/json")) {
    res.status(415).json({ error: "Send the inquiry as JSON." });
    return;
  }
  if (!allowInquiry(req.ip ?? "unknown")) {
    res
      .set("Retry-After", String(windowMs / 1000))
      .status(429)
      .json({ error: "Too many attempts. Please try again later." });
    return;
  }
  next();
});

app.post(
  "/api/inquiries",
  express.json({ limit: "24kb" }),
  async (req, res) => {
    const result = inquirySchema.safeParse(req.body);
    if (!result.success) {
      res
        .status(400)
        .json({ error: "Please check the inquiry fields and try again." });
      return;
    }
    try {
      await sendInquiry(result.data);
      res.status(200).json({ success: true });
    } catch (error) {
      if (error instanceof MailUnavailable) {
        res
          .status(503)
          .json({ error: "Email delivery is currently unavailable." });
        return;
      }
      console.error("Inquiry email delivery failed.");
      res
        .status(502)
        .json({ error: "Email delivery is currently unavailable." });
    }
  }
);

const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error.status === 413) {
    res.status(413).json({ error: "Inquiry is too large." });
    return;
  }
  if (error.status === 400) {
    res.status(400).json({ error: "Invalid JSON." });
    return;
  }
  res.status(500).json({ error: "Unable to process the inquiry." });
};

app.use(handleError);

export default app;
