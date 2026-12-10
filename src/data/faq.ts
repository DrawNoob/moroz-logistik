export interface FaqItem {
  question: string;
  answer: string;
}

/** Rendered visibly on every page and as FAQPage structured data on the homepage. */
export const faq: FaqItem[] = [
  {
    question: 'Wie schnell ist ein Entsorgungstermin möglich?',
    answer:
      'Oft sind kurzfristige Termine möglich. Nach Ihrer Anfrage melden wir uns schnell zur Terminbestätigung.',
  },
  {
    question: 'Was kostet eine Entsorgung?',
    answer:
      'Der Preis hängt von Volumen, Etage, Zugang und Material ab. Sie erhalten vorab ein klares Angebot ohne versteckte Kosten.',
  },
  {
    question: 'Entsorgen Sie auch Keller, Dachboden und Nachlass?',
    answer:
      'Ja. Wir übernehmen komplette Entrümpelungen inkl. Sortierung, Abtransport und fachgerechter Entsorgung.',
  },
  {
    question: 'Entsorgen Sie auch für Firmen und Gewerbe?',
    answer:
      'Ja, wir entsorgen auch Büros, Lager und Gewerbeflächen und planen Termine so, dass Ihr Betrieb weiterlaufen kann.',
  },
  {
    question: 'Arbeiten Sie nur in Frankfurt?',
    answer:
      'Unser Fokus ist Frankfurt am Main und Umgebung. Für angrenzende Gebiete bieten wir Entsorgung nach Absprache an.',
  },
];
