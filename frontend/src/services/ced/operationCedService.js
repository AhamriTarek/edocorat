// Port de src/app/core/directeur-ced/services/operation-ced.service.ts (OperationCedService)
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
/** GET api/get-ced-sujets/[?limit=50&offset=N] */
export function getSujets(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-ced-sujets/`, offset));
}
/** GET api/get-ced-candidats/[?limit=50&offset=N] */
export function getCandidats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-ced-candidats/`, offset));
}
/** GET api/get-ced-commissions/ */
export function getCommissions() {
  return http.get(`${API_URL}/api/get-ced-commissions/`);
}
/** GET api/get-ced-resultats/[?limit=50&offset=N] */
export function getResultats(offset = undefined) {
  return http.get(withOffset(`${API_URL}/api/get-ced-resultats/`, offset));
}

const operationCedService = { getFormationDoctorales, getProfesseurs, getSujets, getCandidats, getCommissions, getResultats };
export default operationCedService;
