/**
 * Every image of the site, imported statically so Next.js knows its size,
 * builds a blur placeholder and serves AVIF/WebP at the right width.
 * Photos come from the school's website (educatree.net) and its Google Maps pages.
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

// photos the school published on its Google Maps pages
import algerSalon from '@/assets/photos/alger-salon.jpg';
import algerClassroom from '@/assets/photos/alger-classroom.jpg';
import algerWindows from '@/assets/photos/alger-windows.jpg';
import babEzzouarHall from '@/assets/photos/babezzouar-hall.jpg';
import babEzzouarReception from '@/assets/photos/babezzouar-reception.jpg';
import babEzzouarTerrace from '@/assets/photos/babezzouar-terrace.jpg';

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

export const PHOTOS = {
  hallway, reception, classroom1, classroom2, classroom3, classInSession,
  terrace, lounge, lounge2, loungePortrait, studentsHallway, memories,
  algerSalon, algerClassroom, algerWindows, babEzzouarHall, babEzzouarReception, babEzzouarTerrace,
};

export const BRAND = { logoHorizontal, logoStacked, logoRound };

export const ICONS3D = { target: iconTarget, globe: iconGlobe, star: iconStar, heart: iconHeart, chat: iconChat };

/** Scrolling strip of the home page: each photo with the campus it shows. */
export const CAMPUS_GALLERY = [
  { src: algerSalon, campus: 'alger-centre' },
  { src: reception, campus: 'ben-aknoun' },
  { src: babEzzouarReception, campus: 'bab-ezzouar' },
  { src: algerClassroom, campus: 'alger-centre' },
  { src: studentsHallway, campus: 'ben-aknoun' },
  { src: babEzzouarTerrace, campus: 'bab-ezzouar' },
  { src: classInSession, campus: 'ben-aknoun' },
  { src: loungePortrait, campus: 'bab-ezzouar' },
  { src: hallway, campus: 'ben-aknoun' },
] as const;
