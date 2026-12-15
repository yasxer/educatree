/** Join class names, skipping falsy values. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');

/** Algerian number as written on the site → tel: link (+213). */
export const telHref = (phone: string) => `tel:+213${phone.replace(/\s/g, '').replace(/^0/, '')}`;

/** Google Maps links built from a search query. */
export const mapsEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=15&output=embed&iwloc=near`;
export const mapsDirectionsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
