import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { test } from "node:test";
import nodemailer from "nodemailer";
import app from "./inquiry-app";

const inquiry = {
  name: "Local Test",
  email: "example@example.com",
  company: "Example Company",
  type: "Website Development",
  budget: "Under ₹10,000",
  message: "This inquiry is for automated local verification.",
  website: "",
};

test("inquiry endpoint validates input and reports success only after email acceptance", async context => {
  const server = createServer(app);
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  context.after(
    () =>
      new Promise<void>((resolve, reject) =>
        server.close(error => (error ? reject(error) : resolve()))
      )
  );
  const { port } = server.address() as AddressInfo;
  const url = "http://127.0.0.1:" + port + "/api/inquiries";
  const post = (body: unknown) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  assert.equal((await fetch(url)).status, 405);
  assert.equal(
    (await fetch(url, { method: "POST", body: "bad content type" })).status,
    415
  );
  assert.equal(
    (
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Sec-Fetch-Site": "cross-site",
        },
        body: "{}",
      })
    ).status,
    403
  );
  assert.equal((await post({ ...inquiry, email: "invalid" })).status, 400);
  assert.equal((await post({ ...inquiry, website: "spam" })).status, 400);

  for (const key of ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"]) {
    const saved = process.env[key];
    delete process.env[key];
    context.after(() => {
      if (saved === undefined) delete process.env[key];
      else process.env[key] = saved;
    });
  }
  const unavailable = await post(inquiry);
  assert.equal(unavailable.status, 503);
  assert.equal((await unavailable.json()).success, undefined);

  process.env.SMTP_HOST = "invalid.example";
  process.env.SMTP_USER = "smtp@example.com";
  process.env.SMTP_PASS = "local-test";
  let accept = false;
  const mail: nodemailer.SendMailOptions[] = [];
  const transport = {
    async sendMail(message: nodemailer.SendMailOptions) {
      mail.push(message);
      return { accepted: accept ? ["inbox@example.com"] : [] };
    },
  } as unknown as ReturnType<typeof nodemailer.createTransport>;
  context.mock.method(nodemailer, "createTransport", () => transport);

  const rejected = await post(inquiry);
  assert.equal(rejected.status, 502);
  assert.equal((await rejected.json()).success, undefined);
  accept = true;
  const accepted = await post(inquiry);
  assert.equal(accepted.status, 200);
  assert.deepEqual(await accepted.json(), { success: true });
  assert.equal(mail.length, 2);
  assert.equal(mail[1].replyTo, inquiry.email);
  assert.match(String(mail[1].text), /Under ₹10,000/);
  assert.equal((await post(inquiry)).status, 429);
});
