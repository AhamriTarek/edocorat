// Client HTTP : équivalent de HttpClient + AuthorizationInterceptor
// (src/app/shared/interceptors/authorization.interceptor.ts).
//  - ajoute « Authorization: Bearer <tk> » si un jeton est stocké ;
//  - sur une réponse 401 (sauf api/token/, api/register/, api/verify-is-prof/) : rafraîchit le
//    jeton via api/token/refresh/ puis rejoue la requête (les requêtes concurrentes attendent) ;
//    si le rafraîchissement échoue, le stockage est vidé et la requête reste en attente
//    (comme le BehaviorSubject de l'intercepteur Angular).
//  - en mode démo (VITE_USE_MOCK=true), la réponse vient de src/mocks/.
import { API_URL, USE_MOCK } from '../config/env';
import { clearTokens, getAuthToken, getRefreshToken, updateAuthToken } from './tokenStorage';

/** Equivalent de HttpErrorResponse (status, error = corps de la réponse). */
export class HttpErrorResponse extends Error {
  constructor({ status, statusText = '', error = null, url = '' }) {
    super(`Http failure response for ${url}: ${status} ${statusText}`);
    this.name = 'HttpErrorResponse';
    this.status = status;
    this.statusText = statusText;
    this.error = error;
    this.url = url;
  }
}

let mockModule = null;
async function mockHandle(method, url, body) {
  if (!mockModule) mockModule = await import('../mocks/index.js');
  return mockModule.handleMockRequest(method, url, body);
}

async function parseBody(response, asBlob = false) {
  if (asBlob && response.ok) return response.blob();
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch { return text; }
}

async function rawRequest(method, url, body, token, extraHeaders = {}, asBlob = false) {
  const headers = { Accept: 'application/json, text/plain, */*', ...extraHeaders };
  let payload;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined && body !== null) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  else if (method !== 'GET' && method !== 'DELETE') { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body ?? null); }
  if (token !== null && token !== undefined) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(url, { method, headers, body: payload });
  } catch {
    throw new HttpErrorResponse({ status: 0, statusText: 'Unknown Error', url });
  }
  const data = await parseBody(response, asBlob);
  if (!response.ok) throw new HttpErrorResponse({ status: response.status, statusText: response.statusText, error: data, url });
  return data;
}

// --- rafraîchissement du jeton (logique de handleUnAuthroized) ---
let isRefreshing = false;
let waiters = [];
function waitForNewToken() {
  return new Promise(resolve => waiters.push(resolve));
}
function refreshAuthToken() {
  return rawRequest('POST', `${API_URL}/api/token/refresh/`, { refresh: getRefreshToken() }, getAuthToken());
}

async function request(method, url, body, options = {}) {
  if (USE_MOCK) return mockHandle(method, url, body);
  const tk = getAuthToken();
  try {
    return await rawRequest(method, url, body, tk, options.headers, options.responseType === 'blob');
  } catch (err) {
    if (
      err instanceof HttpErrorResponse &&
      !url.includes('api/token/') &&
      !url.includes('api/register/') &&
      !url.includes('api/verify-is-prof/') &&
      err.status === 401
    ) {
      if (!isRefreshing) {
        isRefreshing = true;
        refreshAuthToken().then(
          res => {
            isRefreshing = false;
            updateAuthToken(res.access);
            const list = waiters; waiters = [];
            list.forEach(resolve => resolve(res.access));
          },
          () => {
            isRefreshing = false;
            clearTokens();
          },
        );
      }
      const newToken = await waitForNewToken();
      return rawRequest(method, url, body, newToken, options.headers, options.responseType === 'blob');
    }
    throw err;
  }
}

export const http = {
  get: (url, options) => request('GET', url, undefined, options),
  post: (url, body, options) => request('POST', url, body, options),
  put: (url, body, options) => request('PUT', url, body, options),
  patch: (url, body, options) => request('PATCH', url, body, options),
  delete: (url, options) => request('DELETE', url, undefined, options),
};

export default http;
