interface FormState {
  name: string;
  email: string;
  token: string;
  apiUrl: string;
}

const STORAGE_KEY = 'formWizardState';

function persist(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function loadState(): FormState {
  const defaults: FormState = { name: '', email: '', token: '', apiUrl: '' };
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === 'string' ? parsed.name : defaults.name,
        email: typeof parsed.email === 'string' ? parsed.email : defaults.email,
        token: typeof parsed.token === 'string' ? parsed.token : defaults.token,
        apiUrl: typeof parsed.apiUrl === 'string' ? parsed.apiUrl : defaults.apiUrl,
      };
    }
  } catch {}
  return defaults;
}

const state: FormState = loadState();

export function getState(): Readonly<FormState> {
  return state;
}

export function setName(name: string) {
  state.name = name;
  persist();
}

export function setEmail(email: string) {
  state.email = email;
  persist();
}

export function setToken(token: string) {
  state.token = token;
  persist();
}

export function setApiUrl(apiUrl: string) {
  state.apiUrl = apiUrl;
  persist();
}

const SUBMIT_PATH = '/api/cloud/v1/invite/submit';

export function getSubmitUrl(): string {
  if (import.meta.env.DEV) return SUBMIT_PATH;
  const base = state.apiUrl.replace(/\/+$/, '');
  return base ? `${base}${SUBMIT_PATH}` : SUBMIT_PATH;
}

export function clearState(): void {
  // state.name = '';
  // state.email = '';
  // state.token = '';
  // state.apiUrl = '';
  // try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
}
