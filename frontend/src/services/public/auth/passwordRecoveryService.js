// Port de src/app/public/services/auth/password-recovery.service.ts (PasswordRecoveryService)
import { API_URL } from '../../../config/env';
import { http } from '../../http';

/** POST api/request-password-reset/ { email, redirectUrl } -> true / false (jamais d'erreur) */
export function requestPasswordReset(email) {
  return http
    .post(`${API_URL}/api/request-password-reset/`, {
      email,
      redirectUrl: `${window.origin}/home/candidat/perform-reset`,
    })
    .then(() => true, () => false);
}

/** PATCH api/perform-password-reset/ { password, token } -> true / false */
export function resetPassword(password, token) {
  return http.patch(`${API_URL}/api/perform-password-reset/`, { password, token }).then(() => true, () => false);
}

const passwordRecoveryService = { requestPasswordReset, resetPassword };
export default passwordRecoveryService;
