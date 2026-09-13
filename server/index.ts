import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { sendInquiry } from "./inquiry";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json());

  app.post("/api/inquiries", async (req, res) => {
    const { name, email, phone, company, type, message } = req.body ?? {};

    if (!name || !email || !type || !message) {
      res.status(400).json({ error: "Name, email, project type, and message are required." });
      return;
    }

    try {
      await sendInquiry({ name, email, phone, company, type, message });
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Inquiry email failed", error);
      const message = error instanceof Error ? error.message : "Unable to send your inquiry right now.";
      res.status(message === "Email delivery is not configured yet." ? 503 : 500).json({ error: message });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
