import type { Consent } from './consent';

export default function CookieConsent({ onChoose }: { onChoose: (consent: Consent) => void }) {
  return (
    <aside
      className="cookie-consent"
      role="region"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="cookie-consent-label">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h8M8 15h8" />
          <path d="M10 7v4M14 13v4" />
        </svg>
        Cookie preferences
      </div>
      <h2 id="cookie-consent-title">Your privacy, your choice.</h2>
      <p id="cookie-consent-description">
        <span className="cookie-description-full">We use local storage to save your consent. Allow preferences to remember your theme, too. No analytics or advertising cookies.</span>
        <span className="cookie-description-compact">Save your theme for next time? Essential storage remembers your consent. No analytics or ads.</span>
      </p>
      <div className="cookie-consent-actions">
        <button type="button" onClick={() => onChoose('essential')}>Essential only</button>
        <button type="button" className="cookie-consent-accept" onClick={() => onChoose('preferences')}>Allow preferences</button>
      </div>
      <p className="cookie-consent-note">Change your choice anytime in the footer.</p>
      <nav className="cookie-policy-links" aria-label="Privacy information"><a href="/privacy-policy">Privacy</a><span aria-hidden="true">/</span><a href="/cookie-policy">Cookies</a></nav>
    </aside>
  );
}
