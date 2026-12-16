/*
 * API Arsip (Vercel Serverless Function) — tanpa dependency.
 * Tugasnya: membuat link sementara (presigned URL) ke Backblaze B2 supaya
 * file project hanya bisa diunggah / diunduh oleh admin yang sudah login.
 * Kunci rahasia B2 TIDAK pernah dikirim ke browser; disimpan di Environment Variables Vercel.
 */
const crypto = require('crypto');

const SUPABASE_URL = 'https://otronsgbruobxghrvtja.supabase.co';
const SUPABASE_KEY = 'sb_publishable_QKZxMXFW04NfujYbrSquJQ_DuHI1JlG';
const MAX_BYTES = 100 * 1024 * 1024; // 100 MB

const env = () => {
  const e = process.env;
  const endpoint = String(e.B2_ENDPOINT || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const m = /^s3\.([^.]+)\.backblazeb2\.com$/.exec(endpoint);
  return {
    keyId: e.B2_KEY_ID,
    appKey: e.B2_APP_KEY,
    bucket: e.B2_BUCKET,
    endpoint,
    region: m ? m[1] : '',
    adminEmail: String(e.ADMIN_EMAIL || '').trim().toLowerCase(),
    origins: String(e.ALLOWED_ORIGINS || 'https://www.saiddesign.web.id,https://saiddesign.web.id')
      .split(',').map((s) => s.trim()).filter(Boolean)
  };
};

const sha256hex = (d) => crypto.createHash('sha256').update(d).digest('hex');
const hmac = (k, d) => crypto.createHmac('sha256', k).update(d).digest();
const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const encPath = (p) => p.split('/').map(enc).join('/');

const signingKey = (secret, date, region) =>
  hmac(hmac(hmac(hmac('AWS4' + secret, date), region), 's3'), 'aws4_request');

const stamp = (now = new Date()) => {
  const a = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  return { amzDate: a, date: a.slice(0, 8) };
};

/** Presigned URL (query-string auth), path-style: https://endpoint/bucket/key */
function presign({ cfg, method, key, expires = 900, query = {}, now }) {
  const { amzDate, date } = stamp(now);
  const scope = `${date}/${cfg.region}/s3/aws4_request`;
  const params = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${cfg.keyId}/${scope}`,
    'X-Amz-Date': amzDate,
    'X-Amz-Expires': String(expires),
    'X-Amz-SignedHeaders': 'host',
    ...query
  };
  const qs = Object.keys(params).sort().map((k) => `${enc(k)}=${enc(params[k])}`).join('&');
  const uri = `/${cfg.bucket}/${encPath(key)}`;
  const canonical = [method, uri, qs, `host:${cfg.endpoint}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const toSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256hex(canonical)].join('\n');
  const sig = crypto.createHmac('sha256', signingKey(cfg.appKey, date, cfg.region)).update(toSign).digest('hex');
  return `https://${cfg.endpoint}${uri}?${qs}&X-Amz-Signature=${sig}`;
}

/** Request bertanda tangan lewat header (dipakai server -> B2 langsung) */
async function signedFetch({ cfg, method, path, query = '', body = '', extraHeaders = {} }) {
  const { amzDate, date } = stamp();
  const payloadHash = sha256hex(body);
  const headers = {
    host: cfg.endpoint,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
    ...extraHeaders
  };
  const names = Object.keys(headers).map((h) => h.toLowerCase()).sort();
  const canonHeaders = names.map((n) => `${n}:${String(headers[Object.keys(headers).find((h) => h.toLowerCase() === n)]).trim()}\n`).join('');
  const signedHeaders = names.join(';');
  const canonical = [method, path, query, canonHeaders, signedHeaders, payloadHash].join('\n');
  const scope = `${date}/${cfg.region}/s3/aws4_request`;
  const toSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256hex(canonical)].join('\n');
  const sig = crypto.createHmac('sha256', signingKey(cfg.appKey, date, cfg.region)).update(toSign).digest('hex');
  headers.Authorization = `AWS4-HMAC-SHA256 Credential=${cfg.keyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${sig}`;
  delete headers.host;
  const url = `https://${cfg.endpoint}${path}${query ? '?' + query : ''}`;
  return fetch(url, { method, headers, body: body || undefined });
}

const fail = (status, message) => Object.assign(new Error(message), { status });

async function requireAdmin(req, cfg) {
  const m = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  if (!m) throw fail(401, 'Belum login.');
  const r = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${m[1]}` }
  });
  if (!r.ok) throw fail(401, 'Sesi login tidak valid. Silakan login ulang.');
  const user = await r.json();
  if (!cfg.adminEmail || String(user.email || '').toLowerCase() !== cfg.adminEmail) {
    throw fail(403, 'Akun ini tidak punya akses.');
  }
}

const safeName = (n) =>
  String(n || 'file').normalize('NFKD').replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, ' ').trim().slice(0, 120) || 'file';

const assertKey = (key) => {
  if (typeof key !== 'string' || !/^vault\/[0-9a-f-]{36}\/[^/]+$/.test(key)) throw fail(400, 'Key file tidak valid.');
};

async function handle(req) {
  const cfg = env();
  const missing = ['keyId', 'appKey', 'bucket', 'endpoint', 'region', 'adminEmail'].filter((k) => !cfg[k]);
  if (missing.length) throw fail(500, 'Konfigurasi server belum lengkap (Environment Variables Vercel): ' + missing.join(', '));

  await requireAdmin(req, cfg);

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = {}; } }
  body = body || {};

  switch (body.action) {
    case 'ping':
      return { ok: true };

    case 'upload-url': {
      const size = Number(body.size) || 0;
      if (size <= 0) throw fail(400, 'File kosong.');
      if (size > MAX_BYTES) throw fail(400, 'File melebihi batas 100 MB.');
      const name = safeName(body.filename);
      const key = `vault/${crypto.randomUUID()}/${name}`;
      return { key, fileName: name, url: presign({ cfg, method: 'PUT', key, expires: 1800 }) };
    }

    case 'download-url': {
      assertKey(body.key);
      const name = safeName(body.filename || body.key.split('/').pop());
      const url = presign({
        cfg, method: 'GET', key: body.key, expires: 600,
        query: { 'response-content-disposition': `attachment; filename="${name.replace(/"/g, '')}"; filename*=UTF-8''${enc(name)}` }
      });
      return { url };
    }

    case 'delete': {
      assertKey(body.key);
      const r = await signedFetch({ cfg, method: 'DELETE', path: `/${cfg.bucket}/${encPath(body.key)}` });
      if (!r.ok && r.status !== 404) throw fail(502, 'Gagal menghapus di B2 (' + r.status + ').');
      return { ok: true };
    }

    case 'setup-cors': {
      // Dijalankan sekali. Butuh application key yang boleh mengubah pengaturan bucket.
      const origins = cfg.origins.map((o) => `<AllowedOrigin>${o}</AllowedOrigin>`).join('');
      const xml = `<?xml version="1.0" encoding="UTF-8"?><CORSConfiguration><CORSRule>${origins}` +
        `<AllowedMethod>PUT</AllowedMethod><AllowedMethod>GET</AllowedMethod><AllowedMethod>HEAD</AllowedMethod>` +
        `<AllowedHeader>*</AllowedHeader><ExposeHeader>ETag</ExposeHeader><MaxAgeSeconds>3600</MaxAgeSeconds>` +
        `</CORSRule></CORSConfiguration>`;
      const md5 = crypto.createHash('md5').update(xml).digest('base64');
      const r = await signedFetch({
        cfg, method: 'PUT', path: `/${cfg.bucket}`, query: 'cors=', body: xml,
        extraHeaders: { 'content-md5': md5, 'content-type': 'application/xml' }
      });
      if (!r.ok) throw fail(502, 'B2 menolak pengaturan CORS (' + r.status + '): ' + (await r.text()).slice(0, 300));
      return { ok: true };
    }

    default:
      throw fail(400, 'Aksi tidak dikenal.');
  }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Gunakan POST.' });
  try {
    res.status(200).json(await handle(req));
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Terjadi kesalahan.' });
  }
};
module.exports._internal = { presign, signedFetch, enc };
