// Port de src/app/core/candidat/services/candidat-parcours.service.ts (CandidatParcoursService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/candidat-parcours/ -> Result<Diplome> */
export function getInfoDiplomes() {
  return http.get(`${API_URL}/api/candidat-parcours/`);
}

/** GET api/candidat-parcours/ ; avec `type` : le diplôme de ce type (ou undefined). */
export function getDiplomes(type = undefined) {
  return http.get(`${API_URL}/api/candidat-parcours/`).then(data => {
    if (type) {
      let res = undefined;
      data.results.every(entry => {
        if (entry.type === type) {
          res = entry;
        }
        return entry.type !== type;
      });
      return res;
    }
    return data;
  });
}

/** POST api/candidat-parcours/ (FormData multipart) */
export function addDiplome(diplome) {
  return http.post(`${API_URL}/api/candidat-parcours/`, diplome);
}

/** PATCH api/candidat-parcours/{id}/ (FormData multipart) */
export function updateDiplome(diplome, diplomeId) {
  return http.patch(`${API_URL}/api/candidat-parcours/${diplomeId}/`, diplome);
}

/** DELETE api/candidat-parcours/{id}/ (Observable dans l'Angular : promesse ici) */
export function deleteDiplome(diplomeId) {
  return http.delete(`${API_URL}/api/candidat-parcours/${diplomeId}/`);
}

const candidatParcoursService = { getInfoDiplomes, getDiplomes, addDiplome, updateDiplome, deleteDiplome };
export default candidatParcoursService;
