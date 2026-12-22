import crypto from 'node:crypto';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { config } from '../config.js';
import { sendInquiryNotification } from '../mailer.js';
import { createInquiry, getStorageMode, listInquiries, updateInquiryStatus } from '../store.js';
import { validateInquiry } from '../validation.js';

export const inquiriesRouter = Router();

const inquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 10 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many inquiries submitted from this address. Please try again in a few minutes.',
  },
});

function requireAdminKey(req, res, next) {
  if (!config.adminApiKey) {
    return res.status(403).json({
      error: 'Admin access is disabled. Set ADMIN_API_KEY in .env to manage stored inquiries.',
    });
  }

  const headerKey =
    req.get('x-api-key') ||
    (req.get('authorization')?.startsWith('Bearer ')
      ? req.get('authorization').slice(7).trim()
      : '');

  const expected = Buffer.from(config.adminApiKey, 'utf8');
  const provided = Buffer.from(headerKey, 'utf8');

  if (expected.length !== provided.length || !crypto.timingSafeEqual(expected, provided)) {
    return res.status(401).json({ error: 'Invalid or missing API key.' });
  }

  return next();
}

// Public endpoint: submit a contact inquiry
inquiriesRouter.post('/', inquiryRateLimiter, async (req, res, next) => {
  try {
    const { isValid, errors, values } = validateInquiry(req.body);
    if (!isValid) {
      return res.status(400).json({
        error: 'Validation failed. Please review the highlighted fields.',
        errors,
      });
    }

    const inquiry = await createInquiry(values);
    const emailResult = await sendInquiryNotification(inquiry);

    return res.status(201).json({
      message: 'Your inquiry has been received and saved.',
      referenceId: inquiry.referenceId,
      createdAt: inquiry.createdAt,
      storage: getStorageMode(),
      emailNotificationSent: emailResult.sent,
      emailNotificationStatus: emailResult.sent ? 'sent' : emailResult.reason,
    });
  } catch (error) {
    return next(error);
  }
});

// Protected admin endpoint: list stored inquiries
inquiriesRouter.get('/', requireAdminKey, async (_req, res, next) => {
  try {
    const inquiries = await listInquiries();
    return res.json({ storage: getStorageMode(), count: inquiries.length, inquiries });
  } catch (error) {
    return next(error);
  }
});

// Protected admin endpoint: update inquiry status
inquiriesRouter.patch('/:id', requireAdminKey, async (req, res, next) => {
  try {
    const updated = await updateInquiryStatus(req.params.id, req.body?.status);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    return res.json({ inquiry: updated });
  } catch (error) {
    return next(error);
  }
});
