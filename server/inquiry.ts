import nodemailer from "nodemailer";

export type Inquiry = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  type: string;
  message: string;
};

export async function sendInquiry(inquiry: Inquiry) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("Email delivery is not configured yet.");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO || process.env.SMTP_USER,
    replyTo: inquiry.email,
    subject: `New inquiry: ${inquiry.type} from ${inquiry.name}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone || "Not provided"}`,
      `Company: ${inquiry.company || "Not provided"}`,
      `Project type: ${inquiry.type}`,
      "",
      inquiry.message,
    ].join("\n"),
  });
}