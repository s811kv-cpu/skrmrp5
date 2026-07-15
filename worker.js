import { onRequestPost as register } from './functions/api/auth/register.js';
import { onRequestPost as login } from './functions/api/auth/login.js';
import { onRequestGet as me } from './functions/api/auth/me.js';
import { onRequestPost as logout } from './functions/api/auth/logout.js';
import { onRequestGet as contentGet, onRequestPut as contentPut } from './functions/api/content.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/auth/register' && request.method === 'POST') return await register({ request, env, ctx });
      if (url.pathname === '/api/auth/login' && request.method === 'POST') return await login({ request, env, ctx });
      if (url.pathname === '/api/auth/me' && request.method === 'GET') return await me({ request, env, ctx });
      if (url.pathname === '/api/auth/logout' && request.method === 'POST') return await logout({ request, env, ctx });
      if (url.pathname === '/api/content' && request.method === 'GET') return await contentGet({ request, env, ctx });
      if (url.pathname === '/api/content' && request.method === 'PUT') return await contentPut({ request, env, ctx });
      if (url.pathname === '/' || url.pathname === '') {
        return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
      }
      return env.ASSETS.fetch(request);
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Внутренняя ошибка сервера.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }
  }
};
