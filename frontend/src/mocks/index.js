// Mode démo (VITE_USE_MOCK=true) : faux backend appelé par src/services/http.js.
// Les réponses ont la même forme que celles attendues par les modèles Angular ; toutes les
// données sont fictives (« Candidat Démo », « Sujet de démonstration 1 »…).
// Ajout d'une route : voir src/mocks/routes/*.js ([méthode, motif d'URL, (ctx) => réponse]).
import { API_URL } from '../config/env';
import { HttpErrorResponse } from '../services/http';
import { db, saveDb } from './db';
import candidatRoutes from './routes/candidat';
import directeursRoutes, { scolariteRoutes } from './routes/directeurs';
import professeurRoutes from './routes/professeur';
import publicRoutes from './routes/public';

const LATENCY_MS = 150;

const routes = [...publicRoutes, ...candidatRoutes, ...professeurRoutes, ...directeursRoutes, ...scolariteRoutes].map(([method, pattern, handler]) => {
  const keys = [];
  const regex = new RegExp(
    '^' + pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/:(\w+)/g, (m, k) => { keys.push(k); return '([^/]+)'; }) + '$',
  );
  return { method, regex, keys, handler };
});

/** Erreur HTTP simulée (même forme que HttpErrorResponse). */
export function mockError(status, error = null) {
  return new HttpErrorResponse({ status, statusText: status === 404 ? 'Not Found' : 'Error', error, url: '' });
}

function relativePath(url) {
  const u = new URL(url, window.location.origin);
  const full = u.origin + u.pathname;
  if (API_URL && full.startsWith(API_URL)) return { path: full.slice(API_URL.length) || '/', query: u.searchParams };
  if (!API_URL && u.origin === window.location.origin) return { path: u.pathname, query: u.searchParams };
  return { path: full, query: u.searchParams }; // URL externe (ex. API des pays)
}

export async function handleMockRequest(method, url, body) {
  await new Promise(resolve => setTimeout(resolve, LATENCY_MS));
  const { path, query } = relativePath(url);
  for (const r of routes) {
    if (r.method !== method) continue;
    const m = r.regex.exec(path);
    if (!m) continue;
    const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    const result = await r.handler({ params, query, body, db });
    saveDb();
    if (result instanceof Blob) return result;
    return result === undefined ? null : JSON.parse(JSON.stringify(result));
  }
  throw new HttpErrorResponse({ status: 404, statusText: 'Not Found', error: { detail: `Route de démonstration absente : ${method} ${path}` }, url });
}
