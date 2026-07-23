import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const transport = nodemailer.createTransport({
  host: env.EMAIL_HOST,
  port: env.EMAIL_PORT,
  secure: env.EMAIL_PORT === 465,
  auth: {
    user: env.EMAIL_USER,
    pass: env.EMAIL_PASS
  }
});

export const sendEmail = async ({ to, subject, html, attachments = [] }) => {
  await transport.sendMail({
    from: `Portfolio <${env.EMAIL_USER}>`,
    to,
    subject,
    html,
    attachments
  });
};
