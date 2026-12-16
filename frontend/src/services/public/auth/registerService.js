// Port de src/app/public/services/auth/register.service.ts (RegisterService)
import { API_URL } from '../../../config/env';
import { clearCredentials } from '../../authService';
import { http } from '../../http';

/** POST api/verify-token/ { token } -> PreRegistration { nom, prenom, email } */
export function verifyToken(token) {
  return http.post(`${API_URL}/api/verify-token/`, { token });
}

/** POST api/register/candidat/ (efface d'abord les identifiants) */
export function registerCandidat(payload) {
  clearCredentials();
  return new Promise((resolve, reject) => {
    http.post(`${API_URL}/api/register/candidat/`, payload).then(
      () => resolve('Account created successfully'),
      () => reject('An error occured'),
    );
  });
}

const registerService = { verifyToken, registerCandidat };
export default registerService;
