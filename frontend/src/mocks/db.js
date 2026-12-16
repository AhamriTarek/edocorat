// Données du mode démo, conservées dans sessionStorage pendant la session du navigateur
// (localStorage est vidé à chaque connexion/déconnexion par tokenStorage.clearTokens()).
import { initialData } from './data';

const KEY = 'edoc-demo-db-v1';

function load() {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) return { ...initialData(), ...JSON.parse(raw) };
  } catch {
    // données de session illisibles : on repart des données initiales
  }
  return initialData();
}

export const db = load();

export function saveDb() {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    // stockage indisponible : les données restent en mémoire
  }
}

/** Réinitialise les données de démonstration (utile pour les tests). */
export function resetDb() {
  Object.keys(db).forEach(k => delete db[k]);
  Object.assign(db, initialData());
  saveDb();
}
