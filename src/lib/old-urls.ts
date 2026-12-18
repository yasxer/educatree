/**
 * Addresses of the school's previous WordPress site (its sitemap, Dec. 2026)
 * and the page that replaces each one, so that Google results, bookmarks and
 * shared links keep working once this site is on educatree.net.
 * Old English pages had no prefix. /contact and /fr/contact still exist as they are.
 */
const OLD_URLS: [oldPaths: { en: string; fr: string; de: string }, newPath: string][] = [
  [{ en: '/about-us', fr: '/fr/a-propos-de-nous', de: '/de/uber-uns' }, '/about'],
  [{ en: '/about-us/teachers', fr: '/fr/a-propos-de-nous/enseignants', de: '/de/uber-uns/lehrer' }, '/about'],
  [{ en: '/courses', fr: '/fr/cours', de: '/de/kurse' }, '#langues'],
  [{ en: '/openday', fr: '/fr/openday', de: '/de/offener-tag' }, '#evenements'],
  [{ en: '/faq', fr: '/fr/faq', de: '/de/faq' }, '/contact'],
  [{ en: '/educatree-recrute', fr: '/fr/educatree-recrute', de: '/de/educatree-stellt-ein' }, '/contact'],
  [{ en: '/bewerbung-als-deutschlehrer-in', fr: '/fr/candidature-pour-enseignant-allemand', de: '/de/bewerbung-als-deutschlehrer-in' }, '/contact'],
  [
    {
      en: '/formulaire-dinscription-aux-cours-dallemand-en-ligne',
      fr: '/fr/formulaire-dinscription-aux-cours-dallemand-en-ligne',
      de: '/de/anmeldungsformular-fur-online-deutschkurs',
    },
    '/contact#inscription',
  ],
  [{ en: '/coming-soon', fr: '/fr/bientot-disponible', de: '/de/demnachst-verfugbar' }, ''],
];

export const oldUrlRedirects = [
  { source: '/de/kontakt', destination: '/de/contact', permanent: true },
  ...OLD_URLS.flatMap(([old, path]) =>
    (['en', 'fr', 'de'] as const).map((l) => ({ source: old[l], destination: `/${l}${path}`, permanent: true })),
  ),
];
