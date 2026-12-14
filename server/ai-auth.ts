import type { Plugin } from 'vite';
import crypto from 'crypto';
import { GoogleGenAI } from '@google/genai';

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function aiAuthPlugin(): Plugin {
  return {
    name: 'ai-auth-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'POST' || (req.url !== '/api/ai/generate' && req.url !== '/api/auth/login')) {
          return next();
        }
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const payload = JSON.parse(body || '{}');
            if (req.url === '/api/auth/login') {
              const u = String(payload.username || '').trim().toLowerCase();
              const p = String(payload.password || '');
              const adminUser = (process.env.ADMIN_USERNAME || 'admin').toLowerCase();
              const adminPass = process.env.ADMIN_PASSWORD || '';
              const clientUser = (process.env.CLIENT_USERNAME || 'client').toLowerCase();
              const clientPass = process.env.CLIENT_PASSWORD || '';

              if (adminPass && (u === adminUser || u === 'admin') && safeEqual(p, adminPass)) {
                res.statusCode = 200;
                return res.end(JSON.stringify({ ok: true, role: 'admin', displayName: 'Nick Kraemer' }));
              }
              if (clientPass && u === clientUser && safeEqual(p, clientPass)) {
                res.statusCode = 200;
                return res.end(JSON.stringify({ ok: true, role: 'user', displayName: payload.username }));
              }
              res.statusCode = 401;
              return res.end(JSON.stringify({ ok: false, error: 'Invalid credentials' }));
            }

            if (req.url === '/api/ai/generate') {
              const apiKey = process.env.GEMINI_API_KEY;
              if (!apiKey) {
                res.statusCode = 503;
                return res.end(JSON.stringify({ error: 'AI service is not configured on server.' }));
              }
              const ai = new GoogleGenAI({ apiKey });
              const config: Record<string, unknown> = {};
              if (payload.systemInstruction) config.systemInstruction = String(payload.systemInstruction);
              if (payload.useGoogleSearch) config.tools = [{ googleSearch: {} }];

              const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: payload.contents,
                config: Object.keys(config).length ? config : undefined,
              });
              res.statusCode = 200;
              return res.end(JSON.stringify({ text: response.text || '' }));
            }
          } catch (err: any) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err?.message || 'Internal server error' }));
          }
        });
      });
    },
  };
}
