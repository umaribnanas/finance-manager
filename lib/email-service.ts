import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.APP_USER,
    pass: process.env.APP_KEY,
  },
});

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  return transport.sendMail({
    from: `"Finance App" <finman@umaribnanas.com>`,
    to,
    subject,
    text,
    html,
  });
}
