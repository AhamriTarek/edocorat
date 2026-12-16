// Port de src/app/core/directeur-labo/services/labo-sujet.service.ts (LaboSujet)
import { API_URL } from '../../config/env';
import { http } from '../http';

const withOffset = (url, offset) => (offset ? `${url}?limit=50&offset=${offset}` : url);

/** GET api/sujetslabo/[?limit=50&offset=N] -> Result<Sujet> */
export function getSubjects(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/sujetslabo/`, offset));
}
/** GET api/formation-doctorale/ -> Result<FormationDoctorale> */
export function getFormationsDoctorales() {
  return http.get(`${API_URL}/api/formation-doctorale/`);
}
/** GET api/get-professeurs/ -> Result<Professeur> */
export function getProfesseurs() {
  return http.get(`${API_URL}/api/get-professeurs/`);
}
/** POST api/sujetslabo/ */
export function addSujet(sujet) {
  return http.post(`${API_URL}/api/sujetslabo/`, sujet);
}
/** DELETE api/sujetslabo/{id}/ */
export function deleteSujet(id) {
  return http.delete(`${API_URL}/api/sujetslabo/${id}/`);
}
/** PUT api/sujetslabo/{id}/ */
export function updateSujet(sujet, id) {
  return http.put(`${API_URL}/api/sujetslabo/${id}/`, sujet);
}
/** GET api/examiner/[?limit=50&offset=N] -> Result<Examiner> */
export function fetchResultats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/examiner/`, offset));
}

const laboSujet = { getSubjects, getFormationsDoctorales, getProfesseurs, addSujet, deleteSujet, updateSujet, fetchResultats };
export default laboSujet;
