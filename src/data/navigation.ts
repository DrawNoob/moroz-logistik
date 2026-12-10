export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Über uns', href: '/#about' },
  { label: 'Leistungen', href: '/#services' },
  { label: 'Galerie', href: '/#gallery' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const legalNav: NavLink[] = [
  { label: 'Impressum', href: '/impressum/' },
  { label: 'Datenschutz', href: '/datenschutz/' },
];
