import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSupabaseConfigured } from './config.js';
import { supabase } from './supabase.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const ALLOWED_STATUSES = new Set(['new', 'in_review', 'resolved']);
let writeChain = Promise.resolve();

export function getStorageMode() {
  return isSupabaseConfigured ? 'supabase' : 'local_json';
}

export function generateReferenceId() {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `RT-${year}-${token}`;
}

function mapSupabaseRow(row) {
  return {
    id: row.id,
    referenceId: row.reference_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---------- Local JSON fallback helpers ----------

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(INQUIRIES_FILE);
  } catch {
    await fs.writeFile(INQUIRIES_FILE, '[]\n', 'utf8');
  }
}

async function readAllUnsafe() {
  await ensureDataFile();
  const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeAllAtomic(items) {
  await ensureDataFile();
  const tmpFile = `${INQUIRIES_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, `${JSON.stringify(items, null, 2)}\n`, 'utf8');
  await fs.rename(tmpFile, INQUIRIES_FILE);
}

// ---------- Public store API (Supabase or local JSON fallback) ----------

export async function listInquiries() {
  if (supabase) {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Supabase query failed: ${error.message}`);
    }
    return (data || []).map(mapSupabaseRow);
  }

  const items = await readAllUnsafe();
  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createInquiry({ name, email, phone, subject, message }) {
  const referenceId = generateReferenceId();

  if (supabase) {
    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        reference_id: referenceId,
        name,
        email,
        phone: phone || null,
        subject,
        message,
        status: 'new',
      })
      .select('*')
      .single();

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    return mapSupabaseRow(data);
  }

  const task = writeChain.then(async () => {
    const items = await readAllUnsafe();
    const now = new Date().toISOString();
    const record = {
      id: crypto.randomUUID(),
      referenceId,
      name,
      email,
      phone: phone || null,
      subject,
      message,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };
    items.push(record);
    await writeAllAtomic(items);
    return record;
  });

  writeChain = task.catch(() => {});
  return task;
}

export async function updateInquiryStatus(id, status) {
  if (!ALLOWED_STATUSES.has(status)) {
    const err = new Error('Invalid status. Allowed values: new, in_review, resolved.');
    err.statusCode = 400;
    throw err;
  }

  if (supabase) {
    const { data, error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      if (error.code === '22P02') {
        const err = new Error('Invalid inquiry ID format.');
        err.statusCode = 400;
        throw err;
      }
      throw new Error(`Supabase update failed: ${error.message}`);
    }
    return data ? mapSupabaseRow(data) : null;
  }

  const task = writeChain.then(async () => {
    const items = await readAllUnsafe();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    items[index] = {
      ...items[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    await writeAllAtomic(items);
    return items[index];
  });

  writeChain = task.catch(() => {});
  return task;
}
