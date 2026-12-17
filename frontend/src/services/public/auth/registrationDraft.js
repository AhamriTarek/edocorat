const DRAFT_KEY = 'edocorat.candidatRegistrationDraft';

export function saveRegistrationDraft(data) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
}

export function loadRegistrationDraft() {
  const value = sessionStorage.getItem(DRAFT_KEY);
  if (!value) return undefined;
  try {
    const data = JSON.parse(value);
    if (data && typeof data.email === 'string' && typeof data.nom === 'string' && typeof data.prenom === 'string') {
      return data;
    }
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  clearRegistrationDraft();
  return undefined;
}

export function clearRegistrationDraft() {
  sessionStorage.removeItem(DRAFT_KEY);
}
