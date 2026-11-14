export const legalLinks = [
  { href: '/privacy-policy', title: 'Privacy Policy' },
  { href: '/terms-and-conditions', title: 'Terms & Conditions' },
  { href: '/cookie-policy', title: 'Cookie Policy' },
];

export function getLegalPage() {
  return legalLinks.find((page) => page.href === window.location.pathname.replace(/\/$/, ''));
}
