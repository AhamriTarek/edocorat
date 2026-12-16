// Port de src/app/public/services/calendar.service.ts (CalendarService)
import { API_URL } from '../../config/env';
import { http } from '../http';

/** GET api/get-calendrier/ -> Calendrier[] */
export function getCalenders() {
  return http.get(`${API_URL}/api/get-calendrier/`);
}

const calendarService = { getCalenders };
export default calendarService;
