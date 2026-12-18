import { notFound } from 'next/navigation';

/** Any unknown address inside a language: show [locale]/not-found with the header and footer. */
export const dynamicParams = true;

export default function MissingPage() {
  notFound();
}
