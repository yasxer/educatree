/** Shape of a sign-up request, shared by the form (client) and the action (server). */

export const LANGUAGE_OPTIONS = ['de', 'en', 'es', 'fr'] as const;
export const COURSE_OPTIONS = ['standard', 'intensive', 'individual'] as const;
export const HOUR_OPTIONS = ['morning', 'afternoon', 'evening'] as const;
export const SOURCE_OPTIONS = ['instagram', 'facebook', 'tiktok', 'google', 'friend', 'fair'] as const;

export type SignupRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  languages: string[];
  level: string;
  courseTypes: string[];
  hours: string[];
  campus: string;
  source: string;
  message: string;
  locale: string;
};

export type FieldError = 'firstName' | 'lastName' | 'phone' | 'email' | 'languages';

export type ContactState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: FieldError[] }
  | { status: 'success'; name: string }
  | { status: 'error' };

const text = (data: FormData, key: string, max = 200) => String(data.get(key) ?? '').trim().slice(0, max);
const list = (data: FormData, key: string, allowed: readonly string[]) =>
  data.getAll(key).map(String).filter((v) => allowed.includes(v));

export function parseSignup(data: FormData): { request: SignupRequest; errors: FieldError[] } {
  const request: SignupRequest = {
    firstName: text(data, 'firstName', 80),
    lastName: text(data, 'lastName', 80),
    email: text(data, 'email', 120),
    phone: text(data, 'phone', 30),
    city: text(data, 'city', 80),
    languages: list(data, 'languages', LANGUAGE_OPTIONS),
    level: text(data, 'level', 20),
    courseTypes: list(data, 'courseTypes', COURSE_OPTIONS),
    hours: list(data, 'hours', HOUR_OPTIONS),
    campus: text(data, 'campus', 40),
    source: text(data, 'source', 20),
    message: text(data, 'message', 2000),
    locale: text(data, 'locale', 5),
  };
  const errors: FieldError[] = [];
  if (!request.firstName) errors.push('firstName');
  if (!request.lastName) errors.push('lastName');
  // Algerian mobile/landline, with or without +213 / spaces
  if (!/^(\+?213|0)\s?[1-9](?:[\s.-]?\d){7,8}$/.test(request.phone)) errors.push('phone');
  if (request.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) errors.push('email');
  if (request.languages.length === 0) errors.push('languages');
  return { request, errors };
}
