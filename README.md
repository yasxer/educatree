# EducaTree — site web

Site trilingue (français, anglais, allemand) d'EducaTree Language Institute, l'école d'allemand et d'anglais (Alger, Sétif).
Construit avec **Next.js 16** (App Router), **React 19** et **TypeScript**, sans librairie UI : CSS Modules + un petit design system.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:5178
npm run build      # build de production (pages statiques)
npm start          # sert le build sur le port 5178
npm run typecheck
```

Node 20.9 ou plus récent.

## Pages

| URL | Contenu |
| --- | --- |
| `/fr`, `/en`, `/de` | Accueil : arbre animé, langues, niveaux A1 → C1, méthode, campus en photos, démarches Allemagne, événements, campus avec cartes, avis |
| `/{langue}/about` | À propos : histoire, mission & vision, engagement, valeurs |
| `/{langue}/contact` | Formulaire d'inscription complet, contacts directs, cartes des campus |

`/` redirige vers la langue enregistrée (cookie `NEXT_LOCALE`), sinon celle du navigateur, sinon le français (`src/proxy.ts`).

## Structure

```
src/
  app/[locale]/        pages, layout racine (polices, métadonnées, JSON-LD)
  app/sitemap.ts       sitemap.xml avec les versions de chaque langue
  components/
    layout/            Header, Footer, MobileBar, LangSwitch, SiteEffects
    home/ about/ contact/ campus/ shared/ ui/ tree/
  content/site.ts      faits de l'école : téléphones, adresses, réseaux, campus
  content/images.ts    toutes les images (imports statiques → AVIF/WebP + flou)
  i18n/                config des langues + dictionnaires fr.ts / en.ts / de.ts
  lib/contact/         validation, server action et envoi du formulaire
  styles/globals.css   tokens (couleurs, typo), boutons, sections
  assets/              photos (educatree.net), logo, icônes 3D, posts Instagram
```

- **Modifier un texte** : `src/i18n/dictionaries/*.ts`. Le français est la référence : l'anglais et l'allemand doivent avoir exactement la même forme (TypeScript le vérifie).
- **Modifier un téléphone, une adresse, un campus** : `src/content/site.ts`.
- **Ajouter une photo** : la placer dans `src/assets/photos/` puis l'exporter depuis `src/content/images.ts`.

## Formulaire d'inscription

Le formulaire (`/contact`) est validé dans le navigateur puis sur le serveur (server action).
Pour recevoir les demandes, copier `.env.example` en `.env.local` et remplir **une** des options :

- `RESEND_API_KEY` (+ `CONTACT_TO`, `CONTACT_FROM`) : chaque demande arrive par e-mail via [Resend](https://resend.com).
- `CONTACT_WEBHOOK_URL` : chaque demande est envoyée en JSON à un webhook (Make, Zapier, Google Apps Script → Google Sheets…).

Sans configuration, en développement la demande est seulement affichée dans la console ; en production le formulaire affiche une erreur avec le téléphone et Instagram.

## Performance

Pensé pour les téléphones et PC anciens :

- pages générées en statique, images servies en AVIF/WebP à la bonne taille ;
- l'arbre du hero est dessiné une fois puis mis en cache ; mode léger automatique sur les appareils faibles (forçable avec `?lite`) ;
- les cartes Google ne se chargent qu'à l'approche de la section ;
- les animations infinies s'arrêtent hors écran ; effets de survol seulement sur souris ;
- `prefers-reduced-motion` respecté.

## Sources

Textes, photos, adresses et numéros : site officiel educatree.net et Instagram @educatreedz.
