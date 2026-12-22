import nodemailer from 'nodemailer';
import { config, isSmtpConfigured } from './config.js';

let cachedTransporter = null;

function getTransporter() {
  if (!isSmtpConfigured) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }
  return cachedTransporter;
}

export async function sendInquiryNotification(inquiry) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const textLines = [
    `New website inquiry received (${inquiry.referenceId})`,
    '--------------------------------------------------',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    inquiry.phone ? `Phone: ${inquiry.phone}` : null,
    `Subject: ${inquiry.subject}`,
    `Submitted: ${inquiry.createdAt}`,
    '',
    'Message:',
    inquiry.message,
  ].filter(Boolean);

  try {
    await transporter.sendMail({
      from: config.smtp.from,
      to: config.smtp.notifyTo,
      replyTo: inquiry.email,
      subject: `[${inquiry.referenceId}] ${inquiry.subject}`,
      text: textLines.join('\n'),
    });
    return { sent: true };
  } catch (error) {
    console.error('[mailer] Failed to send inquiry email:', error.message);
    return { sent: false, reason: 'send_failed' };
  }
}
