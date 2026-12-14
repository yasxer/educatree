// Fixed facts taken from @educatreedz (bio, posts, highlights).
// All translatable copy lives in i18n.tsx.

export const PHONE_MAIN = '0670 63 78 78';
export const PHONE_ALT = '0670 03 68 78';
export const tel = (n: string) => `tel:+213${n.replace(/\s/g, '').replace(/^0/, '')}`;
export const INSTAGRAM = 'https://www.instagram.com/educatreedz/';
export const SPRACHCAFE_FORM = 'https://forms.cloud.microsoft/r/XUxSR52axn';

export const NAV_IDS = ['langues', 'niveaux', 'methode', 'demarches', 'campus'] as const;

export const MARQUEE = [
  'Hallo', 'Hello', 'Willkommen', 'Welcome', 'Guten Tag', 'Good morning',
  'Danke', 'Thank you', 'Viel Erfolg', 'Good luck', 'Gemeinsam lernen', 'Learn together',
];

export const LANG_META = [
  { key: 'de' as const, greet: 'Willkommen!', flag: ['#1b1b1b', '#C8102E', '#F2B705'] },
  { key: 'en' as const, greet: 'Welcome!', flag: [] as string[] },
];

export const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const WHY_ICONS = ['school', 'pin', 'cert', 'teach', 'tree', 'doc'] as const;

export const BEYOND_IMGS = ['./ig/p05.jpg', './ig/p01.jpg', './ig/p08.jpg', './ig/p02.jpg'];

export const CAMPUS = [
  { city: 'Alger Centre', region: 'alger' as const, phone: '0660 82 28 02' },
  { city: 'Ben Aknoun', region: 'alger' as const, phone: PHONE_MAIN },
  { city: 'Bab Ezzouar', region: 'alger' as const, phone: PHONE_MAIN },
  { city: 'Sétif', region: 'setif' as const, phone: PHONE_MAIN, isNew: true },
];

// real Google reviews, quoted as written (French)
export const REVIEWS = [
  { name: 'Ines', text: "On me l'a recommandée et je la recommande à 1000 %. Excellente école ! On apprend très vite, la méthode est géniale." },
  { name: 'Bouchra O.', text: "J'ai passé un super après-midi au Sprachcafé, je vous le recommande pour améliorer votre allemand." },
];

export const GALLERY = ['p02', 'p05', 'p06', 'p04', 'p08', 'p03', 'p01', 'p07', 'p09', 'p10'].map((p) => `./ig/${p}.jpg`);
