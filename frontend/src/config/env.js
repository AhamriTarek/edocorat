// Equivalent de src/environments/environment.ts (Angular) : valeurs lues dans frontend/.env.*
// (la valeur Angular 'https://e127.0.0.1' contenait une faute de frappe et n'est pas reprise).

/** URL du backend REST, sans « / » final (ex. http://localhost:8080). */
export const API_URL = String(import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

/** Mode démo : réponses fictives de src/mocks/ au lieu des appels HTTP. */
export const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? 'false').trim().toLowerCase() === 'true';

/** Client ID OAuth Google (Google Identity Services) pour la connexion des professeurs. */
export const GOOGLE_CLIENT_ID = String(import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();

export const environment = {
  production: import.meta.env.PROD,
  API_URL,
};
