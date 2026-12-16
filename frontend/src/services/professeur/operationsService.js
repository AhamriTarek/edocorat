// Port de src/app/core/professeur/services/operations.service.ts (OperationsService)
import { API_URL } from '../../config/env';
import { http } from '../http';

const withOffset = (url, offset) => (offset ? `${url}?limit=50&offset=${offset}` : url);

/** GET api/formation-doctorale/ */
export function getFormationDoctorales() {
  return http.get(`${API_URL}/api/formation-doctorale/`);
}
/** GET api/get-professeurs/ */
export function getProfesseurs() {
  return http.get(`${API_URL}/api/get-professeurs/`);
}
/** GET api/sujets/ */
export function getSujets() {
  return http.get(`${API_URL}/api/sujets/`);
}
/** GET api/sujets/{id}/ */
export function getSujet(id) {
  return http.get(`${API_URL}/api/sujets/${id}/`);
}
/** POST api/sujets/ */
export function addSujet(sujet) {
  return http.post(`${API_URL}/api/sujets/`, sujet);
}
/** DELETE api/sujets/{id}/ */
export function deleteSujet(sujet) {
  return http.delete(`${API_URL}/api/sujets/${sujet.id}/`);
}
/** PUT api/sujets/{id}/ */
export function updateSujet(sujet, id) {
  return http.put(`${API_URL}/api/sujets/${id}/`, sujet);
}
/** GET api/participant/ */
export function getCommissions() {
  return http.get(`${API_URL}/api/participant/`);
}
/** GET api/examiner/[?limit=50&offset=N] */
export function getResultats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/examiner/`, offset));
}
/** GET api/inscrits/[?limit=50&offset=N] */
export function getMesInscrits(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/inscrits/`, offset));
}

const operationsService = { getFormationDoctorales, getProfesseurs, getSujets, getSujet, addSujet, deleteSujet, updateSujet, getCommissions, getResultats, getMesInscrits };
export default operationsService;

// --- Ajouts demandés par la spécification (pas d'équivalent dans l'Angular de référence)
/** PATCH api/examiner/{id}/ { noteDossier, noteEntretien, decision, valider } */
export function updateExaminer(id, body) {
  return http.patch(`${API_URL}/api/examiner/${id}/`, body);
}
/** POST api/participant/{id}/notifier/ { type: 'COMMISSION' | 'RESULTAT' } -> { notified } */
export function notifierCommission(id, type) {
  return http.post(`${API_URL}/api/participant/${id}/notifier/`, { type });
}
/** GET api/sujets/{id}/pv/ -> PDF (Blob) */
export function getPv(sujetId) {
  return http.get(`${API_URL}/api/sujets/${sujetId}/pv/`, { responseType: 'blob' });
}
/** Toutes les lignes « examiner » du professeur (jusqu'à 500) */
export function getAllResultats() {
  return http.get(`${API_URL}/api/examiner/?limit=500&offset=0`);
}
