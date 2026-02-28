import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { nextCookies } from "better-auth/next-js";
import { sendEmail } from "./email-service";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DB_CONN_URL,
  }),

  // AUTHENTICATION METHODS
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url, token }, request) => {
      void sendEmail({
        to: user.email,
        subject: "Reset your password",
        text: `This email was sent automatically by Finman App ${process.env.APP_BASE_URL}`,
        html: `
          <div style="font-family:sans-serif">
            <h2>Password Reset Request</h2>
            <p>Click the link below to reset your password.</p>
            <a 
              href="${url}" 
              style="
                display:inline-block;
                padding:10px 16px;
                background:#111;
                color:white;
                border-radius:6px;
                text-decoration:none;
              "
              target="_blank"
              rel="noopener noreferrer"
              >
              Verify Email
            </a>
            <p>If this wasn&apos;t you, here would be a contact-support link if i had one :)</p>
          </div>
        `,
      });
    },
    onPasswordReset: async ({ user }, request) => {
      console.log(`Password for user ${user.email} has been reset.`);
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }, request) => {
      void sendEmail({
        to: user.email,
        subject: "Verify your email address",
        text: `This email was sent automatically by Finman App ${process.env.APP_BASE_URL}`,
        html: `
          <div style="font-family:sans-serif">
            <h2>Welcome to Finman - Your Personal Finance Tracker</h2>
            <p>Please verify your email to continue.</p>
            <a 
              href="${url}" 
              style="
                display:inline-block;
                padding:10px 16px;
                background:#111;
                color:white;
                border-radius:6px;
                text-decoration:none;
              "
              target="_blank"
              rel="noopener noreferrer"
              >
              Verify Email
            </a>
          </div>
        `,
      });
    },
  },
  // socialProviders: {
  //   github: {
  //     clientId: process.env.GITHUB_CLIENT_ID as string,
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
  //   },
  // },
  plugins: [nextCookies()],
});
