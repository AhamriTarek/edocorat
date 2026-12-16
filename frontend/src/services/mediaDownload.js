// Les PDF de /media/ exigent un jeton (Authorization: Bearer) : un simple lien <a href> ne peut pas l'envoyer.
// Ces fonctions récupèrent le fichier avec le jeton puis l'ouvrent / le téléchargent depuis un Blob.
import { API_URL } from '../config/env';
import { http } from './http';

/** Ouvre un fichier protégé de /media/ dans un nouvel onglet. */
export async function openProtectedMedia(path) {
  const blob = await http.get(`${API_URL}${path}`, { responseType: 'blob' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** Enregistre un Blob sous un nom de fichier. */
export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Gestionnaire de clic pour <a href="/media/..."> : télécharge avec le jeton au lieu de naviguer. */
export function onMediaLinkClick(path) {
  return event => {
    if (event) event.preventDefault();
    openProtectedMedia(path).catch(() => window.alert("Impossible d'ouvrir le fichier (accès refusé ou fichier absent)."));
  };
}
