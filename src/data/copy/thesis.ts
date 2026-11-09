export const thesisPage = {
  header: { eyebrow: 'Our thesis', headline: 'Ambition needs the capacity to act.' },
  summary: 'Vuka’s venture studio thesis: bring market knowledge, product development, technology, and operating capacity together to build companies that can thrive under real constraints.',
  essaysLabel: 'Essays',
  emptyState: 'Our essays will appear here as they are published.',
} as const;

export const journalPage = {
  header: {
    eyebrow: 'Studio journal',
    headline: 'Lessons from the work.',
    subcopy: 'Observations on products, technology, and company building, grounded in East African experience and relevant to demanding markets beyond it.',
  },
  thesisLink: { label: 'Read our thesis', href: '/our-thesis' },
  emptyState: 'Studio notes will appear here as they are published.',
  filterEmpty: 'No entries match this topic yet.',
} as const;
