// Port de src/app/core/directeur-labo/services/operations.service.ts (OperationsService)
import { API_URL } from '../../config/env';
import { http } from '../http';

const withOffset = (url, offset) => (offset ? `${url}?limit=50&offset=${offset}` : url);

/** GET api/sujetslabo/[?limit=50&offset=N] */
export function getSujetsLabo(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/sujetslabo/`, offset));
}
/** POST api/commission/ */
export function addCommission(comm) {
  return http.post(`${API_URL}/api/commission/`, comm);
}
/** PUT api/commission/{id}/ (nommée updateSujet dans l'Angular) */
export function updateSujet(comm, id) {
  return http.put(`${API_URL}/api/commission/${id}/`, comm);
}
/** GET api/commission/[?limit=50&offset=N] */
export function getCommissions(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/commission/`, offset));
}
/** GET api/labo_professeur/[?limit=50&offset=N] */
export function getProfesseurs(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/labo_professeur/`, offset));
}
/** DELETE api/commission/{id}/ */
export function deleteCommission(c) {
  return http.delete(`${API_URL}/api/commission/${c.id}/`);
}
/** GET api/labo_candidat/[?limit=50&offset=N] */
export function getCandidats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/labo_candidat/`, offset));
}
/** GET api/get-sujet-candidat/{id}/ */
export function getCandidatsSujet(id) {
  return http.get(`${API_URL}/api/get-sujet-candidat/${id}/`);
}
/** PUT api/labo_valider_examiner/{id}/ */
export function validerCandidat(id, item) {
  return http.put(`${API_URL}/api/labo_valider_examiner/${id}/`, item);
}
/** POST api/convoque-candidat/{id}/ (corps vide) */
export function envoyerNotification(id) {
  return http.post(`${API_URL}/api/convoque-candidat/${id}/`, {});
}

const operationsService = { getSujetsLabo, addCommission, updateSujet, getCommissions, getProfesseurs, deleteCommission, getCandidats, getCandidatsSujet, validerCandidat, envoyerNotification };
export default operationsService;
