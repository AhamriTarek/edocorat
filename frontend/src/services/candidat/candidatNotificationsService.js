// Port de src/app/core/candidat/services/candidat-notifications.service.ts (CandidatNotificationsService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/get-candidat-notifications/ -> Result<Notification> */
export function getNotifications() {
  return http.get(`${API_URL}/api/get-candidat-notifications/`);
}

/** POST api/add-inscription/{x.sujet.id}/ (corps : x) */
export function sendSubjectChosen(x) {
  return http.post(`${API_URL}/api/add-inscription/${x['sujet'].id}/`, x);
}

const candidatNotificationsService = { getNotifications, sendSubjectChosen };
export default candidatNotificationsService;
