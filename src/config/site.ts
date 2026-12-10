/**
 * Central business data. Change phone, e-mail, address etc. here only –
 * header, footer, legal pages and structured data all read from this file.
 */
export const site = {
  name: 'Moroz Logistik',
  url: 'https://moroz-logistik.com',
  locale: 'de_DE',
  lang: 'de',
  defaultTitle: 'Haushaltsauflösung in Frankfurt – Moroz Logistik',
  defaultDescription:
    'Haushaltsauflösung in Frankfurt am Main: Moroz Logistik räumt Wohnungen, Häuser, Keller und Nachlässe – Festpreis nach Besichtigung, besenreine Übergabe.',

  phone: {
    display: '+49 176 700 30 292',
    href: 'tel:+4917670030292',
  },
  email: 'MorozLogistik@gmail.com',
  address: {
    street: 'Baumertstraße 17',
    postalCode: '60386',
    city: 'Frankfurt am Main',
    country: 'DE',
    mapsUrl: 'https://maps.app.goo.gl/3iskuomr4TjrBiTU9',
  },
  owner: 'Oleksandr Moroz',
  managingDirector: 'Tetiana Buhera',
  areaServed: ['Frankfurt am Main', 'Rhein-Main-Gebiet', 'Landkreis Offenbach'],

  /**
   * URL of the Cloudflare Worker that receives the forms (see worker/README.md).
   * Printed by `npm run worker:deploy`, e.g. https://moroz-logistik-forms.<name>.workers.dev
   */
  formEndpoint: 'https://moroz-logistik-forms.moroz-logistik.workers.dev',

  /** Google Analytics 4 – loaded only after cookie consent. Empty string disables it. */
  gaMeasurementId: 'G-502S2KWN9G',
} as const;

export const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;
