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
  /** Google rating, copied by hand from the campus page on Google Maps (December 2026) */
  google?: { rating: number; reviews: number; url: string };
};

/** Opens the "Reviews" tab of a Google Maps page, from the page's id. */
const googleReviews = (id: string) => `https://www.google.com/maps/place/EducaTree/data=!4m4!3m3!1s${id}!9m1!1b1`;

export const CAMPUSES: Campus[] = [
  {
    id: 'ben-aknoun',
    name: 'Ben Aknoun',
    address: '7 Chemin Doudou Mokhtar, Ben Aknoun, Alger',
    phone: '0670 63 78 78',
    mapQuery: 'EducaTree Ben Aknoun',
    google: { rating: 4.8, reviews: 104, url: googleReviews('0x128fb1e4107e27fb:0x65a4e0e8c18c09a4') },
  },
  {
    id: 'alger-centre',
    name: 'Alger Centre',
    address: '21 Avenue Victor Hugo, Alger Centre',
    phone: '0660 82 28 02',
    mapQuery: 'EducaTree Alger',
    google: { rating: 4.7, reviews: 121, url: googleReviews('0x128fb3d786cadc7b:0x2b7f0ad4ef9ff968') },
  },
  {
    id: 'bab-ezzouar',
    name: 'Bab Ezzouar',
    address: '14 Cité Boushaki E, 16042 Bab Ezzouar, Alger',
    phone: '0776 13 28 20',
    mapQuery: 'EducaTree Bab Ezzouar',
    google: { rating: 4.4, reviews: 20, url: googleReviews('0x128e51948f7e4ecf:0x1cd8a2b7708402da') },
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
