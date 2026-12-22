import express, { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

interface StoredInquiry {
  referenceId: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
}

const MAX_BODY_BYTES = '32kb';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function ensureDataFile(): void {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Resolved data path escaped intended directory');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    fs.writeFileSync(INQUIRIES_FILE, '[]', 'utf8');
  }
}

function readInquiries(): StoredInquiry[] {
  ensureDataFile();
  const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
}

function writeInquiries(inquiries: StoredInquiry[]): void {
  ensureDataFile();
  const tempPath = path.resolve(DATA_DIR, `inquiries.${crypto.randomBytes(6).toString('hex')}.tmp`);
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Resolved temp path escaped intended directory');
  }
  fs.writeFileSync(tempPath, JSON.stringify(inquiries, null, 2), 'utf8');
  fs.renameSync(tempPath, INQUIRIES_FILE);
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = Date.parse(`${dateStr}T00:00:00Z`);
  return !Number.isNaN(parsed);
}

function generateReferenceId(): string {
  const year = new Date().getUTCFullYear();
  const code = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `WIU-${year}-${code}`;
}

function timingSafeMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: MAX_BODY_BYTES }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many appointment requests submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | null;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const fullName = cleanText(body.fullName, 100);
    const mobileNumber = cleanText(body.mobileNumber, 25);
    const email = cleanText(body.email, 120);
    const service = cleanText(body.service, 100);
    const preferredDate = cleanText(body.preferredDate, 20);
    const preferredTime = cleanText(body.preferredTime, 40);
    const message = cleanText(body.message, 800);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!isValidPhone(mobileNumber)) {
      fieldErrors.mobileNumber = 'Please enter a valid mobile number (7 to 15 digits).';
    }
    if (email && !isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (service.length < 2) {
      fieldErrors.service = 'Please select a service.';
    }
    if (!isValidDateString(preferredDate)) {
      fieldErrors.preferredDate = 'Please choose a valid appointment date.';
    }
    if (preferredTime.length < 2) {
      fieldErrors.preferredTime = 'Please select a preferred time.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const inquiry: StoredInquiry = {
      referenceId: generateReferenceId(),
      fullName,
      mobileNumber,
      email,
      service,
      preferredDate,
      preferredTime,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = readInquiries();
      existing.unshift(inquiry);
      writeInquiries(existing);

      res.status(201).json({
        saved: true,
        referenceId: inquiry.referenceId,
        createdAt: inquiry.createdAt,
        summary: {
          fullName: inquiry.fullName,
          service: inquiry.service,
          preferredDate: inquiry.preferredDate,
          preferredTime: inquiry.preferredTime,
        },
      });
    } catch (error) {
      console.error('Failed to persist inquiry:', error);
      res.status(500).json({
        error: 'Unable to save your appointment request right now. Please try again shortly.',
      });
    }
  });

  app.get('/api/inquiries', (req: Request, res: Response) => {
    const adminKey = process.env.ADMIN_ACCESS_KEY?.trim();
    if (!adminKey) {
      res.status(503).json({
        error: 'Private inquiry access is not configured. Set ADMIN_ACCESS_KEY in server environment.',
      });
      return;
    }

    const authHeader = req.header('authorization') ?? '';
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const headerKey = req.header('x-admin-key')?.trim() ?? '';
    const provided = bearer || headerKey;

    if (!provided || !timingSafeMatch(provided, adminKey)) {
      res.status(401).json({ error: 'Unauthorized.' });
      return;
    }

    try {
      const inquiries = readInquiries();
      res.json({ count: inquiries.length, inquiries });
    } catch (error) {
      console.error('Failed to read inquiries:', error);
      res.status(500).json({ error: 'Unable to read inquiries.' });
    }
  });

  if (IS_PROD) {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Walk In Unisex Salon server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
