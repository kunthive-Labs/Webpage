import type { ReactNode } from 'react';
import logo from './assets/klab-logo.png';
import { legalLinks } from './legal-links';

const contact = <a href="mailto:labs@kunthive.in">labs@kunthive.in</a>;

const content: Record<string, { intro: string; sections: { title: string; body: ReactNode }[] }> = {
  '/privacy-policy': {
    intro: 'How information is handled when you visit the Kunthive Labs website or get in touch with us.',
    sections: [
      { title: 'About this policy', body: <>Kunthive Labs is an AI research and product collective based in Bangalore, India. This policy covers this website. Individual projects, repositories, and external services may have their own policies. For privacy questions, contact {contact}.</> },
      { title: 'Information we receive', body: <>This website has no account registration, payment checkout, or contact form. If you email us, we receive your email address, message, and any details you choose to share. Please avoid sending sensitive information that is not needed for your enquiry. Hosting and infrastructure providers may process technical information such as your IP address, browser information, requested pages, and request times to deliver and protect the website.</> },
      { title: 'Browser storage and your choices', body: <>We store your consent choice in your browser. If you allow preferences, we also store your selected theme. The current website does not include analytics or advertising trackers. You can change your choice using Cookie settings in the footer, or clear this website’s data in your browser. See our <a href="/cookie-policy">Cookie Policy</a> for the storage details.</> },
      { title: 'How information is used', body: <>We use information you send us to respond to enquiries and manage collaboration. Technical information supports website delivery, security, and troubleshooting. Optional theme storage is used only after you allow preferences; withdrawing that permission removes the saved theme.</> },
      { title: 'Service providers and external links', body: <>The website loads Inter and JetBrains Mono from Google Fonts. Your browser contacts Google to fetch these fonts, which exposes technical request information, including your IP address. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>. Hosting and email providers may process information to deliver their services, including outside your country. Links to GitHub, Discord, and project websites take you to services with their own privacy practices.</> },
      { title: 'Retention and security', body: <>Browser storage remains until you change your choice, clear site data, or your browser removes it. We keep correspondence as needed to respond to and follow up on your enquiry, meet applicable obligations, or address disputes. Provider logs are subject to the relevant provider’s retention practices. No method of transmission or storage can be guaranteed completely secure.</> },
      { title: 'Your requests', body: <>You can contact {contact} to ask about personal information you have shared with us, request correction or deletion, or raise a concern. Rights and exceptions depend on applicable law. We may need to verify your identity before acting on a request. You may also contact the relevant data protection authority where available.</> },
      { title: 'Updates', body: <>We may update this policy as the website changes. The date above identifies the latest revision. Questions about this policy can be sent to {contact}.</> },
    ],
  },
  '/terms-and-conditions': {
    intro: 'The terms for browsing this website and using the information we share here.',
    sections: [
      { title: 'Scope of these terms', body: <>These terms apply to the Kunthive Labs website, operated by Kunthive Labs in Bangalore, India. By using this website, you agree to these terms to the extent permitted by applicable law. If you do not agree, please stop using the website. Contact {contact} with questions.</> },
      { title: 'Using the website', body: <>You may browse the website and share links for lawful purposes. Do not attempt to disrupt the website, gain unauthorised access, introduce malicious code, bypass security controls, or use the site to infringe anyone’s rights.</> },
      { title: 'Content and ownership', body: <>Website text, branding, illustrations, and other materials belong to Kunthive Labs or their respective owners, unless stated otherwise. You may quote brief excerpts with appropriate attribution where permitted by law. Other reuse requires permission or an applicable licence. These terms do not grant a licence to use our branding in a way that suggests endorsement.</> },
      { title: 'Open-source projects', body: <>Software linked from this website is governed by the licence and documentation in its own repository. Those project-specific terms control use, modification, and redistribution of that software. A reference to an open-source project does not mean every website asset has the same licence.</> },
      { title: 'Information and availability', body: <>The website describes research, experiments, and products that may change. We aim to keep information useful, but do not guarantee that it is complete, current, error-free, or suitable for a particular purpose. Project features, release plans, and availability may change. Information on this website is general information and should be independently checked before you rely on it.</> },
      { title: 'External services', body: <>Links to repositories, communities, and project websites are provided for convenience. External services operate under their own terms and policies. We do not control their content, availability, or practices, and a link does not imply endorsement of all content on that service.</> },
      { title: 'Disclaimers and responsibility', body: <>To the extent permitted by applicable law, this website is provided “as is” and “as available”, without warranties about uninterrupted access, accuracy, or fitness for a particular purpose. To that same extent, Kunthive Labs is not responsible for indirect or consequential loss arising from use of this website. Nothing in these terms excludes liability or rights that cannot lawfully be excluded.</> },
      { title: 'Privacy', body: <>Our <a href="/privacy-policy">Privacy Policy</a> explains how information is handled, and our <a href="/cookie-policy">Cookie Policy</a> explains browser storage and consent choices.</> },
      { title: 'Changes and questions', body: <>We may update the website and these terms. The revision date appears above. Changes apply prospectively, subject to applicable law. For questions, permissions, or concerns, email {contact}.</> },
    ],
  },
  '/cookie-policy': {
    intro: 'A clear account of what this website saves in your browser, and how you control it.',
    sections: [
      { title: 'Cookies and local storage', body: <>Cookies and local storage are ways a website can save information in your browser. This website currently uses local storage for consent and optional theme preferences. Unlike cookies, these values are not automatically sent with every request to the server. We do not currently set analytics or advertising cookies in the website application.</> },
      { title: 'What we store', body: <div className="legal-storage-list"><div><code>kunthive-cookie-consent</code><p>Essential: records whether you chose essential storage only or allowed preferences. It prevents the consent banner appearing on each visit.</p></div><div><code>theme</code><p>Optional: stores light, dark, or system mode only after you allow preferences. Choosing Essential only removes this saved value.</p></div></div> },
      { title: 'How long it stays', body: <>These local storage entries have no automatic expiry. They remain in this browser until you remove site data, change the relevant choice, or your browser clears them. They apply to this website and browser; another browser or device has its own choices.</> },
      { title: 'Changing your choice', body: <>Use Cookie settings in the footer to choose Essential only or Allow preferences at any time. Theme switching still works for the current visit if you choose Essential only. Clearing site data also removes the consent record, so the banner will appear again. If your browser blocks storage, your choice applies only during the current visit.</> },
      { title: 'Third-party requests', body: <>Google Fonts is requested to display the site’s typefaces. External services you visit through links may use their own cookies or storage. See our <a href="/privacy-policy">Privacy Policy</a> for more about third-party requests and information handling.</> },
      { title: 'Questions and updates', body: <>We will update this policy if the website’s storage changes. For questions about cookies, storage, or your consent choice, contact {contact}.</> },
    ],
  },
};

export default function LegalPage({ page, onCookieSettings, onToggleTheme }: {
  page: { href: string; title: string };
  onCookieSettings: () => void;
  onToggleTheme: () => void;
}) {
  const policy = content[page.href];
  return (
    <div className="legal-page">
      <header className="legal-header container-custom">
        <a href="/" aria-label="Kunthive Labs home"><img src={logo} alt="Kunthive Labs" /></a>
        <div><button type="button" onClick={onToggleTheme}>Switch theme</button><a href="/">← Back to the lab</a></div>
      </header>
      <main className="legal-main container-custom" id="main-content">
        <div className="legal-heading">
          <span className="legal-eyebrow">Kunthive Labs / Legal</span>
          <h1>{page.title}</h1>
          <p>{policy.intro}</p>
          <span className="legal-date">Last updated: 14 November 2026</span>
        </div>
        <div className="legal-layout">
          <nav aria-label="Legal pages" className="legal-nav">
            {legalLinks.map((link) => <a key={link.href} href={link.href} aria-current={link.href === page.href ? 'page' : undefined}>{link.title}<span aria-hidden="true">↗</span></a>)}
            <button type="button" onClick={onCookieSettings}>Cookie settings</button>
          </nav>
          <article className="legal-content">
            {policy.sections.map((section, index) => (
              <section key={section.title}>
                <span className="legal-section-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div><h2>{section.title}</h2><div className="legal-body">{section.body}</div></div>
              </section>
            ))}
          </article>
        </div>
      </main>
      <footer className="legal-footer container-custom"><span>Kunthive Labs © 2026</span>{contact}<button type="button" onClick={onCookieSettings}>Cookie settings</button><a href="/">Back to home ↑</a></footer>
    </div>
  );
}
