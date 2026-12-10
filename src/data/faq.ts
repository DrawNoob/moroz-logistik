export interface FaqItem {
  question: string;
  answer: string;
}

/** Rendered visibly on every page and as FAQPage structured data on the homepage. */
export const faq: FaqItem[] = [
  {
    question: 'Was kostet eine Haushaltsauflösung?',
    answer:
      'Der Preis hängt von Wohnungsgröße, Menge, Etage und Zugang ab. Nach einer Besichtigung oder anhand von Fotos erhalten Sie einen Festpreis ohne versteckte Kosten.',
  },
  {
    question: 'Wie schnell ist ein Termin möglich?',
    answer:
      'Oft sind kurzfristige Termine möglich – auch am Wochenende. Nach Ihrer Anfrage melden wir uns schnell zur Terminabstimmung.',
  },
  {
    question: 'Übernehmen Sie auch Nachlass, Keller und Dachboden?',
    answer:
      'Ja. Wir lösen Haushalte komplett auf – inklusive Keller, Dachboden und Garage – und gehen dabei diskret und respektvoll vor.',
  },
  {
    question: 'Was passiert mit Möbeln und Gegenständen?',
    answer:
      'Gut erhaltene Dinge geben wir an soziale Partner weiter, der Rest wird sortiert und fachgerecht entsorgt. Am Ende übergeben wir die Räume besenrein.',
  },
  {
    question: 'Arbeiten Sie nur in Frankfurt?',
    answer:
      'Unser Fokus ist Frankfurt am Main und Umgebung. Für angrenzende Gebiete sind wir nach Absprache ebenfalls im Einsatz.',
  },
];
