// Ports des services de src/app/core/directeur-pole/services/ :
// pole-calendrier, pole-candidats, pole-commission, pole-communiquer, pole-inscription, pole-sujet.
import { API_URL } from '../../config/env';
import { http } from '../http';

const withOffset = (url, offset) => (offset ? `${url}?limit=50&offset=${offset}` : url);

// --- PoleCalendrierService
/** GET api/get-calendrier/ -> Calendrier[] */
export function fetchCalendrier() {
  return http.get(`${API_URL}/api/get-calendrier/`);
}
/** PATCH api/update-canlendrier/{id}/ { dateDebut, dateFin } (orthographe de l'URL conservée) */
export function updateCalendrier(calendrierId, dateDebut, dateFin) {
  return http.patch(`${API_URL}/api/update-canlendrier/${calendrierId}/`, { dateDebut, dateFin });
}

// --- PoleCandidatsService
/** GET api/get-all-candidats/[?limit=50&offset=N] -> Result<Postuler> */
export function fetchPoleCandidats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-all-candidats/`, offset));
}

// --- PoleCommissionService
/** GET api/get-all-commissions/[?limit=50&offset=N] */
export function getCommissions(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-all-commissions/`, offset));
}

// --- PoleCommuniquerService
/** PATCH api/publier-sujets/ (corps vide) */
export function publierSujet() {
  return http.patch(`${API_URL}/api/publier-sujets/`, {});
}
/** POST api/publier-liste-attente/ (corps vide) */
export function publierListeAttente() {
  return http.post(`${API_URL}/api/publier-liste-attente/`, {});
}
/** POST api/publier-liste-principale/ (corps vide) */
export function publierListePrincipale() {
  return http.post(`${API_URL}/api/publier-liste-principale/`, {});
}

// --- PoleInscriptionService
/** GET api/get-all-inscriptions/[?limit=50&offset=N] -> Result<Inscription> */
export function fetchPoleInscriptions(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-all-inscriptions/`, offset));
}

// --- PoleSujetService
/** GET api/get-all-sujets/[?limit=50&offset=N] -> Result<Sujet> */
export function fetchPoleSujets(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-all-sujets/`, offset));
}
