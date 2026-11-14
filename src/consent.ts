export const CONSENT_KEY = 'kunthive-cookie-consent';
export type Consent = 'essential' | 'preferences';

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'essential' || value === 'preferences' ? value : null;
  } catch {
    return null;
  }
}

export function readTheme(): 'light' | 'dark' | 'system' {
  try {
    const value = readConsent() === 'preferences' ? localStorage.getItem('theme') : null;
    return value === 'dark' || value === 'system' ? value : 'light';
  } catch {
    return 'light';
  }
}
