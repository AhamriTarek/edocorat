// Port de src/app/core/candidat/services/candidat.service.ts (CandidatService)
import { API_URL } from '../../config/env';
import BacOption from '../../enums/BacOption';
import CIOption from '../../enums/CIOption';
import DeugOption from '../../enums/DeugOption';
import DeustOption from '../../enums/DeustOption';
import DiplomeType from '../../enums/DiplomeType';
import DutOption from '../../enums/DutOption';
import MentionEnum from '../../enums/MentionEnum';
import { http } from '../http';

/** GET api/candidat-info/ -> Candidat */
export function getCandidatInfo() {
  return http.get(`${API_URL}/api/candidat-info/`);
}

/** GET api/get-candidat-profile/{id} -> Candidat (sans « / » final, comme l'Angular) */
export function getCandidatProfile(id) {
  return http.get(`${API_URL}/api/get-candidat-profile/${id}`);
}

/** PUT api/candidat-info/ -> Candidat */
export function updateCandidatInfo(candidat) {
  return http.put(`${API_URL}/api/candidat-info/`, candidat);
}

/** GET api/get-base-config/ -> Config */
export function getConfigInfo() {
  return http.get(`${API_URL}/api/get-base-config/`);
}

const toList = e => Object.keys(e).map(name => ({ name, value: e[name] }));

export const mentions = toList(MentionEnum);
export const TypeBac = toList(BacOption);
export const TypeDut = toList(DutOption);
export const TypesCI = toList(CIOption);
export const TypesDiplomes = toList(DiplomeType);
export const DeugTypes = toList(DeugOption);
export const DeustTypes = toList(DeustOption);

const candidatService = {
  getCandidatInfo, getCandidatProfile, updateCandidatInfo, getConfigInfo,
  mentions, TypeBac, TypeDut, TypesCI, TypesDiplomes, DeugTypes, DeustTypes,
};
export default candidatService;
