import { json, currentUser, readJson, publicUser } from '../_auth.js';

const CONTENT_ID = 'main';

export async function onRequestGet({ env }) {
  const row = await env.DB.prepare('SELECT data, updated_at AS updatedAt FROM portal_content WHERE id = ?').bind(CONTENT_ID).first();
  return json({ data: row ? JSON.parse(row.data) : null, updatedAt: row?.updatedAt || null });
}

export async function onRequestPut({ request, env }) {
  const user = await currentUser(request, env);
  if (!user || !['admin', 'editor'].includes(user.role)) return json({ error: 'Недостаточно прав.' }, 403);
  const body = await readJson(request);
  if (!body || typeof body !== 'object' || !Array.isArray(body.news)) return json({ error: 'Некорректные данные портала.' }, 400);
  const now = new Date().toISOString();
  await env.DB.prepare(`INSERT INTO portal_content (id, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`)
    .bind(CONTENT_ID, JSON.stringify(body), now).run();
  return json({ ok: true, updatedAt: now, user: publicUser(user) });
}
