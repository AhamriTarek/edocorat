// Port de src/app/core/candidat/services/candidat-postuler.service.ts (CandidatPostulerService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/get-published-subjects/[?limit=50&offset=N] -> Result<Sujet> */
export function getPublishedSubjects(offset = undefined) {
  let url = `${API_URL}/api/get-published-subjects/`;
  if (offset) {
    url = `${url}?limit=50&offset=${offset}`;
  }
  return http.get(url);
}

/** GET api/candidat-postules/ -> Result<Postuler> (Observable dans l'Angular : promesse ici) */
export function getSelectedSubjects() {
  return http.get(`${API_URL}/api/candidat-postules/`);
}

/** POST api/candidat-postules/ { sujet } -> Postuler (avec sujet: { id }) ou false */
export function postuler(sujet) {
  return http.post(`${API_URL}/api/candidat-postules/`, { sujet }).then(
    d => ({ ...d, sujet: { id: d['sujet'] } }),
    () => false,
  );
}

/** DELETE api/candidat-postules/{id} -> true / false */
export function deletePostule(id) {
  return http.delete(`${API_URL}/api/candidat-postules/${id}`).then(() => true, () => false);
}

/** PATCH api/candidat-postules/{sujet}/ */
export function updatePostuler(PThese, sujet) {
  return http.patch(`${API_URL}/api/candidat-postules/${sujet}/`, PThese);
}

const candidatPostulerService = { getPublishedSubjects, getSelectedSubjects, postuler, deletePostule, updatePostuler };
export default candidatPostulerService;
