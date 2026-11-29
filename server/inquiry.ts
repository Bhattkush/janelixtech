import nodemailer from "nodemailer";
import { contactEmail } from "../shared/site";
import type { Inquiry } from "../shared/inquiry";

export class MailUnavailable extends Error {}

export async function sendInquiry(inquiry: Inquiry) {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = process.env;
  if (!host || !user || !pass) throw new MailUnavailable();

  const secure = process.env.SMTP_SECURE === "true";
  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || (secure ? 465 : 587)),
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 12000,
  });

  const result = await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to: process.env.MAIL_TO || contactEmail,
    replyTo: inquiry.email,
    subject: "Janelix Tech project inquiry",
    text: [
      "Name: " + inquiry.name,
      "Email: " + inquiry.email,
      "Phone: " + (inquiry.phone || "Not provided"),
      "Company: " + (inquiry.company || "Not provided"),
      "Service: " + inquiry.type,
      "Budget: " + (inquiry.budget || "Not provided"),
      "",
      inquiry.message,
    ].join("\n"),
  });
  if (!result.accepted.length) throw new Error("No recipient accepted");
}
