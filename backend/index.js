const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// Configuración de CORS dinámica
const allowedOrigins = [
  FRONTEND_URL,
  'https://catering-sanmor.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173'
].filter(Boolean).map(url => url.replace(/\/$/, ''));

const ADMIN_SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || ADMIN_PASSWORD;
const SESSION_COOKIE_NAME = 'sanmor_admin_session';

app.use(
  cors({
    origin(origin, callback) {
      // Permitir peticiones sin origen (como Postman o curl)
      if (!origin) {
        callback(null, true);
        return;
      }

      const cleanOrigin = origin.replace(/\/$/, '');
      
      // Lista de orígenes permitidos explícitamente
      const isAllowed = allowedOrigins.some(allowed => allowed.replace(/\/$/, '') === cleanOrigin);
      
      // Permitir cualquier dominio de vercel.app para mayor flexibilidad
      const isVercel = cleanOrigin === 'https://vercel.app' || cleanOrigin.endsWith('.vercel.app');

      if (isAllowed || isVercel || !FRONTEND_URL) {
        callback(null, true);
        return;
      }

      // Si llegamos aquí, está bloqueado. Logueamos el motivo exacto.
      console.error(`[CORS REJECTED] Origin: "${origin}"`);
      console.error(`[CORS INFO] Allowed Origins: ${JSON.stringify(allowedOrigins)}`);
      console.error(`[CORS INFO] FRONTEND_URL Env: "${FRONTEND_URL}"`);
      
      callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(bodyParser.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER || 'tu-correo@gmail.com',
    pass: process.env.SMTP_PASS || 'tu-contraseña-app',
  }
});

const parseCookies = (cookieHeader = '') =>
  cookieHeader.split(';').reduce((cookies, part) => {
    const [rawKey, ...rawValueParts] = part.trim().split('=');
    if (!rawKey) return cookies;
    cookies[rawKey] = decodeURIComponent(rawValueParts.join('='));
    return cookies;
  }, {});

const signSessionValue = (value) => {
  const secret = ADMIN_SESSION_SECRET || 'fallback-session-secret';
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
};

const createSessionToken = () => {
  const value = Buffer.from(`admin-${Date.now()}`).toString('base64url');
  const signature = signSessionValue(value);
  return `${value}.${signature}`;
};

const hasValidAdminSession = (req) => {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE_NAME];
  
  if (!token) {
    console.warn('[AUTH] No session token found in cookies');
    return false;
  }

  const [value, signature] = token.split('.');
  if (!value || !signature) {
    console.warn('[AUTH] Invalid token format');
    return false;
  }

  const expectedSignature = signSessionValue(value);
  
  // Usar una comparación segura pero robusta
  const isValid = crypto.timingSafeEqual(
    Buffer.from(signature, 'utf8'),
    Buffer.from(expectedSignature, 'utf8')
  );

  if (!isValid) {
    console.error('[AUTH] Signature mismatch. Possible secret change or tampering.');
  }

  return isValid;
};

const requireAdmin = (req, res, next) => {
  if (!hasValidAdminSession(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
};

const setAdminSessionCookie = (res) => {
  // En producción (Render/Vercel) necesitamos SameSite=None y Secure para que funcione entre dominios
  const isProd = process.env.NODE_ENV === 'production' || FRONTEND_URL?.includes('vercel.app');
  const sameSite = isProd ? 'None' : 'Lax';
  const secure = isProd ? 'Secure' : '';
  
  const cookieParts = [
    `${SESSION_COOKIE_NAME}=${createSessionToken()}`,
    'HttpOnly',
    'Path=/',
    `SameSite=${sameSite}`,
    secure,
    'Max-Age=604800', // 1 semana
  ].filter(Boolean);

  res.setHeader('Set-Cookie', cookieParts.join('; '));
};

const clearAdminSessionCookie = (res) => {
  const isProd = process.env.NODE_ENV === 'production' || FRONTEND_URL?.includes('vercel.app');
  const sameSite = isProd ? 'None' : 'Lax';
  const secure = isProd ? 'Secure' : '';

  const cookieParts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'Path=/',
    `SameSite=${sameSite}`,
    secure,
    'Max-Age=0',
  ].filter(Boolean);

  res.setHeader('Set-Cookie', cookieParts.join('; '));
};

app.get('/health', (_req, res) => {
  res.status(200).send('OK');
});

app.get('/', (_req, res) => {
  res.status(200).send('Catering SanMor API is running');
});

app.get('/api/health', async (_req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ ok: true });
  } catch (error) {
    console.error('Health check failed:', error.message);
    res.status(500).json({ ok: false });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;

  if (!ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD is not configured.' });
  }

  if (typeof password !== 'string' || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  setAdminSessionCookie(res);
  return res.json({ ok: true });
});

app.post('/api/admin/logout', (_req, res) => {
  clearAdminSessionCookie(res);
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
  const {
    name,
    phone,
    email,
    message,
    requestType = 'consulta',
    eventType = null,
    eventDate = null,
    guestCount = null,
  } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required.' });
  }

  try {
    const result = await db.query(
      `
        INSERT INTO contacts (name, phone, email, message, request_type, event_type, event_date, guest_count)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING id
      `,
      [name, phone, email, message, requestType, eventType, eventDate, guestCount || null]
    );

    try {
      /*
      await transporter.sendMail({
        from: '"Web Catering SanMor" <no-reply@sanmor.com>',
        to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
        subject: `Nuevo Lead: ${name}`,
        text: `Nombre: ${name}\nTel: ${phone}\nEmail: ${email}\n\nMensaje:\n${message}`
      });
      */
      void transporter;
    } catch (mailErr) {
      console.warn('Error sending email:', mailErr.message);
    }

    return res.json({ id: result.rows[0].id, message: 'Contact saved successfully.' });
  } catch (error) {
    console.error('Error inserting contact:', error.message);
    return res.status(500).json({ error: 'Database error.' });
  }
});

app.get('/api/contacts', requireAdmin, async (_req, res) => {
  try {
    const result = await db.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching contacts:', error.message);
    res.status(500).json({ error: 'Database error.' });
  }
});

app.delete('/api/contacts/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await db.query('DELETE FROM contacts WHERE id = $1', [id]);
    res.json({ message: 'Contact deleted successfully.' });
  } catch (error) {
    console.error('Error deleting contact:', error.message);
    res.status(500).json({ error: 'Database error.' });
  }
});

const startServer = async () => {
  try {
    await db.initDb();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize backend:', error.message);
    process.exit(1);
  }
};

startServer();
