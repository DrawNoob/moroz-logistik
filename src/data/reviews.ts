export interface Review {
  author: string;
  phoneMasked: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    author: 'Emilia Schneider',
    phoneMasked: '+49 176 4832****',
    date: '2026-02-11',
    rating: 5,
    text: 'Sehr professionell, pünktlich und sauber. Der gesamte Umzug war stressfrei.',
  },
  {
    author: 'Hedwig Müller',
    phoneMasked: '+49 152 9031****',
    date: '2025-11-07',
    rating: 4.5,
    text: 'Faire Preise, schnelle Arbeit und klare Kommunikation. Wir waren sehr zufrieden.',
  },
  {
    author: 'Felix Becker',
    phoneMasked: '+49 160 5519****',
    date: '2025-08-29',
    rating: 5,
    text: 'Top Team. Alles kam unbeschädigt an und wurde schnell aufgebaut.',
  },
  {
    author: 'Lena Hofmann',
    phoneMasked: '+49 157 2448****',
    date: '2025-05-19',
    rating: 4.5,
    text: 'Anfrage am Abend geschickt, am nächsten Tag schon Rückmeldung. Sehr strukturiert gearbeitet.',
  },
  {
    author: 'Tobias Wagner',
    phoneMasked: '+49 151 7386****',
    date: '2024-12-03',
    rating: 4.5,
    text: 'Wohnung wurde komplett leer gemacht und sauber übergeben. Genau wie abgesprochen.',
  },
  {
    author: 'Sarah Neumann',
    phoneMasked: '+49 175 6194****',
    date: '2024-09-14',
    rating: 5,
    text: 'Sehr freundlich, vorsichtig mit den Möbeln und trotzdem schnell. Preis-Leistung passt.',
  },
  {
    author: 'Daniel Krüger',
    phoneMasked: '+49 162 8475****',
    date: '2024-06-28',
    rating: 4.5,
    text: 'Auch schwere Sachen aus dem 4. Stock kein Problem. Team war pünktlich und sauber.',
  },
  {
    author: 'Julia Baumann',
    phoneMasked: '+49 163 5920****',
    date: '2024-04-09',
    rating: 5,
    text: 'Entrümpelung und Entsorgung in einem Termin erledigt. Sehr entlastend und professionell.',
  },
];
