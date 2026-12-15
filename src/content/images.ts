/**
 * Every image of the site, imported statically so Next.js knows its size,
 * builds a blur placeholder and serves AVIF/WebP at the right width.
 * Photos come from the school's website (educatree.net) and Instagram.
 */

// photos of the campuses (educatree.net)
import hallway from '@/assets/photos/hallway.jpg';
import reception from '@/assets/photos/reception.jpg';
import classroom1 from '@/assets/photos/classroom-1.jpg';
import classroom2 from '@/assets/photos/classroom-2.jpg';
import classroom3 from '@/assets/photos/classroom-3.jpg';
import classInSession from '@/assets/photos/class-in-session.jpg';
import terrace from '@/assets/photos/terrace.jpg';
import lounge from '@/assets/photos/lounge.jpg';
import lounge2 from '@/assets/photos/lounge-2.jpg';
import loungePortrait from '@/assets/photos/lounge-portrait.jpg';
import studentsHallway from '@/assets/photos/students-hallway.jpg';
import memories from '@/assets/photos/memories.jpg';

// brand
import logoHorizontal from '@/assets/brand/logo-horizontal.png';
import logoStacked from '@/assets/brand/logo-stacked.png';
import logoRound from '@/assets/brand/logo-round.jpg';

// 3D icons used on the school's "About us" page
import iconTarget from '@/assets/icons/target.png';
import iconGlobe from '@/assets/icons/globe.png';
import iconStar from '@/assets/icons/star.png';
import iconHeart from '@/assets/icons/heart.png';
import iconChat from '@/assets/icons/chat.png';

// Instagram posts (@educatreedz)
import ig01 from '@/assets/instagram/p01.jpg';
import ig02 from '@/assets/instagram/p02.jpg';
import ig03 from '@/assets/instagram/p03.jpg';
import ig04 from '@/assets/instagram/p04.jpg';
import ig05 from '@/assets/instagram/p05.jpg';
import ig06 from '@/assets/instagram/p06.jpg';
import ig07 from '@/assets/instagram/p07.jpg';
import ig08 from '@/assets/instagram/p08.jpg';
import ig09 from '@/assets/instagram/p09.jpg';
import ig10 from '@/assets/instagram/p10.jpg';

export const PHOTOS = {
  hallway, reception, classroom1, classroom2, classroom3, classInSession,
  terrace, lounge, lounge2, loungePortrait, studentsHallway, memories,
};

export const BRAND = { logoHorizontal, logoStacked, logoRound };

export const ICONS3D = { target: iconTarget, globe: iconGlobe, star: iconStar, heart: iconHeart, chat: iconChat };

export const INSTAGRAM = {
  sprachcafe: ig05,
  infoDay: ig01,
  visaWorkshop: ig08,
  treeWall: ig02,
  berlinPoster: ig06,
  gallery: [ig02, ig05, ig06, ig04, ig08, ig03, ig01, ig07, ig09, ig10],
};
