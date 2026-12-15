/**
 * Facts about the school, taken from the official website (educatree.net)
 * and the Instagram account @educatreedz. Translatable copy lives in
 * src/i18n/dictionaries; everything here is the same in every language.
 */

export const SITE = {
  name: 'EducaTree',
  fullName: 'EducaTree Language Institute',
  foundingYear: 2017,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://educatree.net',
  email: 'educa.tree@gmail.com',
  /** main line, used in the header and the mobile call button */
  phone: '0670 63 78 78',
  social: {
    instagram: 'https://www.instagram.com/educatreedz/',
    facebook: 'https://www.facebook.com/educatreedz',
    tiktok: 'https://www.tiktok.com/@educatreedz',
    handle: '@educatreedz',
  },
  sprachcafeForm: 'https://forms.cloud.microsoft/r/XUxSR52axn',
} as const;

export type CampusId = 'ben-aknoun' | 'alger-centre' | 'bab-ezzouar' | 'setif';

export type Campus = {
  id: CampusId;
  name: string;
  /** street address as published by the school */
  address?: string;
  phone?: string;
  /** Google Maps search used for the embedded map and the directions link */
  mapQuery: string;
  isNew?: boolean;
};

export const CAMPUSES: Campus[] = [
  {
    id: 'ben-aknoun',
    name: 'Ben Aknoun',
    address: '7 Chemin Doudou Mokhtar, Ben Aknoun, Alger',
    phone: '0670 63 78 78',
    mapQuery: 'EducaTree Ben Aknoun',
  },
  {
    id: 'alger-centre',
    name: 'Alger Centre',
    address: '21 Avenue Victor Hugo, Alger Centre',
    phone: '0660 82 28 02',
    mapQuery: 'EducaTree Alger',
  },
  {
    id: 'bab-ezzouar',
    name: 'Bab Ezzouar',
    address: '14 Cité Boushaki E, 16042 Bab Ezzouar, Alger',
    phone: '0776 13 28 20',
    mapQuery: 'EducaTree Bab Ezzouar',
  },
  {
    // announced on Instagram; no street address or phone line published yet
    id: 'setif',
    name: 'Sétif',
    mapQuery: 'Park Mall Sétif',
    isNew: true,
  },
];

export const LEVEL_CODES = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

export const MARQUEE = [
  'Hallo', 'Hello', 'Willkommen', 'Welcome', 'Guten Tag', 'Good morning',
  'Danke', 'Thank you', 'Viel Erfolg', 'Good luck', 'Gemeinsam lernen', 'Learn together',
];

/** Google reviews, quoted as written (French). */
export const REVIEWS = [
  { name: 'Ines', text: "On me l'a recommandée et je la recommande à 1000 %. Excellente école ! On apprend très vite, la méthode est géniale." },
  { name: 'Bouchra O.', text: "J'ai passé un super après-midi au Sprachcafé, je vous le recommande pour améliorer votre allemand." },
];
