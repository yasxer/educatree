# EducaTree — site web

Site vitrine pour **EducaTree Language Institute** (cours d'allemand et d'anglais, centre TestDaF, Alger & Sétif). Concept par YSXR.

- React + TypeScript + Vite
- Trilingue : français, English, Deutsch (`src/i18n.tsx`)
- Arbre d'automne génératif en canvas, optimisé pour les appareils anciens (mode léger automatique, `?lite` pour le prévisualiser)
- Responsive mobile

## Lancer

```bash
npm install
npm run dev      # http://localhost:5178
npm run build    # sortie dans dist/
```

Le formulaire d'inscription est uniquement côté client pour l'instant (aucun envoi).
