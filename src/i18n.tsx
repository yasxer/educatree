import { createContext, Fragment, useContext, type ReactNode } from 'react';

/*
 * Site copy in French (default, as on @educatreedz), English and German.
 * Inline marks: *text* = accent italic, **text** = bold, \n = line break.
 */

export type Locale = 'fr' | 'en' | 'de';
export const LOCALES: { id: Locale; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'de', label: 'DE', name: 'Deutsch' },
];

const fr = {
  meta: { title: "EducaTree — École d'allemand & d'anglais en Algérie" },
  nav: { langues: 'Langues', niveaux: 'Niveaux', methode: 'Méthode', demarches: 'Démarches', campus: 'Campus', inscription: 'Inscription' },
  ui: { signup: "S'inscrire", openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', mainNav: 'Navigation principale', language: 'Langue du site', call: 'Appeler', freeTest: 'Test de niveau gratuit' },
  hero: {
    eyebrow: "Plus grande école d'allemand en Algérie · depuis 2017",
    title: 'Ici, votre projet *Allemagne* prend racine.',
    lead: "Cours d'**allemand** et d'**anglais** de A1 à C1, centre officiel **TestDaF**, et un accompagnement gratuit pour vos démarches : études, Ausbildung, travail, Chancenkarte.",
    cta: 'Réserver mon test de niveau',
    stats: [['4', 'campus'], ['A1→C1', 'parcours intensifs'], ['11.6K', 'sur Instagram']],
    testdaf: 'Centre officiel',
    hint: "Touchez l'arbre 🍂",
    treeAlt: "Arbre d'automne animé, emblème EducaTree",
  },
  langs: {
    eyebrow: 'Deux langues, une méthode',
    title: "Choisissez votre *langue*.\nOn s'occupe du reste.",
    items: {
      de: {
        name: 'Allemand', badge: 'Depuis 2017', go: "Commencer l'allemand",
        pitch: "La plus grande école d'allemand en Algérie. De votre premier « Hallo » jusqu'au C1, avec une méthode pensée pour votre projet Allemagne.",
        points: ['Parcours intensifs A1 → C1', 'Centre officiel d’examen TestDaF', 'Préparation études, Ausbildung, travail', 'Sprachcafé chaque mois'],
      },
      en: {
        name: 'Anglais', badge: 'Nouveau', go: "Commencer l'anglais",
        pitch: "L'anglais avec la même méthode EducaTree : vivante, structurée, centrée sur l'oral. Pour les études, le travail et les voyages.",
        points: ['Niveaux A1 → C1', 'Anglais général & professionnel', 'Préparation aux examens internationaux', 'Petits groupes, beaucoup d’oral'],
      },
    },
  },
  levels: {
    eyebrow: 'Votre parcours',
    title: 'De la *racine* aux fruits :\ncinq niveaux, A1 → C1.',
    tabs: 'Niveaux', prev: 'Niveau précédent', next: 'Niveau suivant', unknown: 'Je ne connais pas mon niveau',
    items: [
      { name: 'Découverte', stage: 'Les racines', text: 'Se présenter, comprendre des phrases simples du quotidien, poser des questions de base.' },
      { name: 'Survie', stage: 'Le tronc', text: 'Parler de soi, de son travail, faire des achats, échanger sur des sujets familiers.' },
      { name: 'Seuil', stage: 'Les branches', text: 'Se débrouiller en voyage, raconter une expérience, défendre un avis simplement. Niveau visé pour beaucoup de démarches.' },
      { name: 'Avancé', stage: 'Le feuillage', text: 'Comprendre des textes complexes, discuter avec aisance. Niveau souvent demandé pour les études et l’Ausbildung.' },
      { name: 'Autonome', stage: 'Les fruits', text: 'S’exprimer couramment, au travail comme à l’université. Prêt pour le TestDaF.' },
    ],
  },
  why: {
    eyebrow: 'La méthode EducaTree',
    title: 'Notre méthode donne *vie*\nà votre projet Allemagne.',
    sub: "De l'allemand aux démarches, EducaTree vous accompagne à chaque étape.",
    items: [
      ["Plus grande école d'allemand en Algérie", "Une référence nationale entièrement dédiée à l'enseignement des langues."],
      ['4 campus', 'Alger Centre, Bab Ezzouar, Ben Aknoun et le nouveau campus de Sétif (Park Mall).'],
      ['Centre officiel TestDaF', "L'examen international d'allemand reconnu pour les études et les démarches en Allemagne."],
      ['Enseignants formés par EducaTree', 'Un accompagnement pédagogique continu pour un enseignement structuré, moderne et de qualité.'],
      ['La méthode EducaTree', 'Moderne et créative, développée et perfectionnée depuis 2017. Parcours intensifs de A1 à C1.'],
      ['Démarches : accompagnement gratuit', 'Équivalence, études, Ausbildung, travail, Chancenkarte : on vous guide à chaque étape.'],
    ],
  },
  demarches: {
    eyebrow: 'Démarches Allemagne',
    title: 'Un accompagnement *gratuit*, de A à Z.',
    sub: "Apprendre la langue n'est que la première branche. Nos conseillers vous suivent jusqu'au départ : dossier, inscriptions, rendez-vous, préparation visa.",
    imgAlt: "Affiche EducaTree : cours d'allemand, Porte de Brandebourg sous la neige",
    sticker: 'Berlin\nwartet!',
    items: [
      ['Études', 'Admission universitaire, Studienkolleg, préparation du dossier et du TestDaF.'],
      ['Ausbildung', 'La formation professionnelle en alternance : trouver, postuler, préparer l’entretien.'],
      ['Travail', 'Reconnaissance des diplômes et préparation à l’embauche en Allemagne.'],
      ['Chancenkarte', 'La carte opportunité : critères, points, dossier. On vérifie tout avec vous.'],
      ['Équivalence médicale', 'Accompagnement pour les filières médicales et paramédicales.'],
    ],
  },
  beyond: {
    eyebrow: "L'expérience EducaTree",
    title: 'Au-delà des *cours*.',
    sub: "Chez EducaTree, l'allemand se pratique, se partage et se vit.",
    items: [
      ['Sprachcafé', 'Un café, mille échanges', 'Pratiquez plus, échangez librement, libérez votre parole, boostez votre oral.'],
      ['Journées démarches', 'Choisissez votre voie', 'Études, Ausbildung, équivalence, Chancenkarte : une journée pour tout comprendre.'],
      ['Workshops visa', 'Réalisez votre projet', 'Préparation du dossier, inscriptions, suivi et conseils d’experts.'],
      ['Sorties éducatives', 'L’allemand grandeur nature', 'Découverte, aventure, nouvel horizon, souvenirs.'],
    ],
    cafeTitle: 'Prochain Sprachcafé',
    cafeText: 'Jeux, échanges et rencontres en allemand, ouverts à tous. Willkommen alle !',
    cafeBtn: "Je m'inscris",
  },
  campus: {
    eyebrow: 'Nos campus',
    title: 'Quatre campus,\nune seule *famille*.',
    isNew: 'Nouveau',
    region: { alger: 'Alger', setif: 'Park Mall' },
    notes: ['Le campus historique, au cœur de la ville.', 'Nouvel étage inauguré + Sprachcafé en terrasse.', 'À deux pas des universités de l’Est algérois.', 'Notre tout nouveau campus.'],
  },
  community: {
    caption: 'Gemeinsam lernen · Gemeinsam wachsen',
    treeAlt: 'Le mur-arbre EducaTree avec les photos des promotions',
    eyebrow: 'Ce que disent nos étudiants',
    title: 'Ils ont fait *pousser*\nleur projet ici.',
    google: 'Avis Google',
    motto: ['Notre devise', 'Gemeinsam lernen, gemeinsam wachsen. Apprendre ensemble, grandir ensemble.'],
    students: 'Étudiants EducaTree',
    gallery: 'Publications Instagram',
    follow: 'Suivre @educatreedz',
  },
  contact: {
    eyebrow: 'Inscription',
    title: "Plantez la première *graine* aujourd'hui.",
    sub: 'Laissez-nous vos coordonnées : un conseiller vous rappelle pour fixer votre test de niveau gratuit et vous présenter les prochaines sessions.',
    name: 'Nom complet', namePh: 'Ex. Amine Benali',
    phone: 'Téléphone', phonePh: '05 / 06 / 07 …',
    lang: 'Langue', de: 'Allemand', en: 'Anglais',
    level: 'Niveau', levelUnknown: 'Je ne sais pas',
    campus: 'Campus',
    submit: 'Réserver mon test de niveau',
    note: 'Gratuit et sans engagement.',
    doneTitle: 'Danke, {name} !',
    doneText: 'Votre demande est bien reçue. Un conseiller EducaTree vous rappelle très vite.',
    again: 'Nouvelle demande',
  },
  footer: {
    about: "Plus grande école d'allemand en Algérie. Centre d'examen TestDaF. Aide visa.",
    nav: 'Navigation', campus: 'Campus', contact: 'Contact', logoAlt: 'Logo EducaTree',
  },
};

export type Dict = typeof fr;

const en: Dict = {
  meta: { title: 'EducaTree — German & English school in Algeria' },
  nav: { langues: 'Languages', niveaux: 'Levels', methode: 'Method', demarches: 'Germany', campus: 'Campuses', inscription: 'Sign up' },
  ui: { signup: 'Sign up', openMenu: 'Open menu', closeMenu: 'Close menu', mainNav: 'Main navigation', language: 'Site language', call: 'Call', freeTest: 'Free placement test' },
  hero: {
    eyebrow: 'The largest German school in Algeria · since 2017',
    title: 'Your *Germany* journey takes root here.',
    lead: '**German** and **English** courses from A1 to C1, an official **TestDaF** centre, and free guidance for your next steps: university, Ausbildung, work, Chancenkarte.',
    cta: 'Book my placement test',
    stats: [['4', 'campuses'], ['A1→C1', 'intensive tracks'], ['11.6K', 'on Instagram']],
    testdaf: 'Official',
    hint: 'Tap the tree 🍂',
    treeAlt: 'Animated autumn tree, the EducaTree emblem',
  },
  langs: {
    eyebrow: 'Two languages, one method',
    title: "Choose your *language*.\nWe'll take care of the rest.",
    items: {
      de: {
        name: 'German', badge: 'Since 2017', go: 'Start German',
        pitch: 'The largest German school in Algeria. From your first “Hallo” all the way to C1, with a method built around your plans for Germany.',
        points: ['Intensive tracks A1 → C1', 'Official TestDaF exam centre', 'Ready for university, Ausbildung, work', 'Sprachcafé every month'],
      },
      en: {
        name: 'English', badge: 'New', go: 'Start English',
        pitch: 'English with the same EducaTree method: lively, structured and focused on speaking. For your studies, your career and your travels.',
        points: ['Levels A1 → C1', 'General & professional English', 'International exam preparation', 'Small groups, lots of speaking'],
      },
    },
  },
  levels: {
    eyebrow: 'Your path',
    title: 'From the *roots* to the fruit:\nfive levels, A1 → C1.',
    tabs: 'Levels', prev: 'Previous level', next: 'Next level', unknown: "I don't know my level",
    items: [
      { name: 'Beginner', stage: 'The roots', text: 'Introduce yourself, understand simple everyday phrases, ask basic questions.' },
      { name: 'Elementary', stage: 'The trunk', text: 'Talk about yourself and your work, go shopping, chat about familiar topics.' },
      { name: 'Intermediate', stage: 'The branches', text: 'Get by when travelling, tell a story, give your opinion simply. The target level for many applications.' },
      { name: 'Upper-intermediate', stage: 'The leaves', text: 'Understand complex texts and talk with ease. Often required for university and Ausbildung.' },
      { name: 'Advanced', stage: 'The fruit', text: 'Speak fluently, at work as at university. Ready for the TestDaF.' },
    ],
  },
  why: {
    eyebrow: 'The EducaTree method',
    title: 'Our method brings your\nGermany plans to *life*.',
    sub: 'From the language to the paperwork, EducaTree is with you at every step.',
    items: [
      ['The largest German school in Algeria', 'A national reference, entirely dedicated to language teaching.'],
      ['4 campuses', 'Algiers Centre, Bab Ezzouar, Ben Aknoun and our new campus in Sétif (Park Mall).'],
      ['Official TestDaF centre', 'The international German exam recognised for university and visa applications in Germany.'],
      ['Teachers trained by EducaTree', 'Ongoing teacher training for structured, modern, high-quality lessons.'],
      ['The EducaTree method', 'Modern and creative, developed and refined since 2017. Intensive tracks from A1 to C1.'],
      ['Free application support', 'Recognition, university, Ausbildung, work, Chancenkarte: we guide you every step of the way.'],
    ],
  },
  demarches: {
    eyebrow: 'Moving to Germany',
    title: '*Free* guidance, from A to Z.',
    sub: 'Learning the language is only the first branch. Our advisers stay with you until departure: file, applications, appointments, visa preparation.',
    imgAlt: 'EducaTree poster: German courses, the Brandenburg Gate in the snow',
    sticker: 'Berlin\nwartet!',
    items: [
      ['University', 'Admission, Studienkolleg, preparing your file and the TestDaF.'],
      ['Ausbildung', 'Germany’s paid vocational training: find a place, apply, prepare the interview.'],
      ['Work', 'Getting your diplomas recognised and preparing to be hired in Germany.'],
      ['Chancenkarte', 'The opportunity card: criteria, points, paperwork. We check it all with you.'],
      ['Medical recognition', 'Support for medical and paramedical professions.'],
    ],
  },
  beyond: {
    eyebrow: 'The EducaTree experience',
    title: 'Beyond the *classroom*.',
    sub: 'At EducaTree, German is something you practise, share and live.',
    items: [
      ['Sprachcafé', 'One coffee, a thousand conversations', 'Practise more, talk freely, find your voice, boost your speaking.'],
      ['Application days', 'Choose your path', 'University, Ausbildung, recognition, Chancenkarte: one day to understand it all.'],
      ['Visa workshops', 'Make it happen', 'Preparing your file, applications, follow-up and expert advice.'],
      ['Educational outings', 'German in real life', 'Discovery, adventure, new horizons, memories.'],
    ],
    cafeTitle: 'Next Sprachcafé',
    cafeText: 'Games, conversation and new friends, in German and open to everyone. Willkommen alle!',
    cafeBtn: 'Sign me up',
  },
  campus: {
    eyebrow: 'Our campuses',
    title: 'Four campuses,\none *family*.',
    isNew: 'New',
    region: { alger: 'Algiers', setif: 'Park Mall' },
    notes: ['Our original campus, in the heart of the city.', 'A brand-new floor + a Sprachcafé terrace.', 'Right next to the universities of East Algiers.', 'Our newest campus.'],
  },
  community: {
    caption: 'Gemeinsam lernen · Gemeinsam wachsen',
    treeAlt: 'The EducaTree tree wall with photos of every class',
    eyebrow: 'What our students say',
    title: 'They grew their\nplans *here*.',
    google: 'Google review (French)',
    motto: ['Our motto', 'Gemeinsam lernen, gemeinsam wachsen. Learn together, grow together.'],
    students: 'EducaTree students',
    gallery: 'Instagram posts',
    follow: 'Follow @educatreedz',
  },
  contact: {
    eyebrow: 'Sign up',
    title: 'Plant the first *seed* today.',
    sub: 'Leave us your details: an adviser will call you back to book your free placement test and tell you about the next sessions.',
    name: 'Full name', namePh: 'e.g. Amine Benali',
    phone: 'Phone', phonePh: '05 / 06 / 07 …',
    lang: 'Language', de: 'German', en: 'English',
    level: 'Level', levelUnknown: "I don't know",
    campus: 'Campus',
    submit: 'Book my placement test',
    note: 'Free, no commitment.',
    doneTitle: 'Thank you, {name}!',
    doneText: 'We have your request. An EducaTree adviser will call you back very soon.',
    again: 'New request',
  },
  footer: {
    about: 'The largest German school in Algeria. TestDaF exam centre. Visa support.',
    nav: 'Navigation', campus: 'Campuses', contact: 'Contact', logoAlt: 'EducaTree logo',
  },
};

const de: Dict = {
  meta: { title: 'EducaTree — Deutsch- & Englischschule in Algerien' },
  nav: { langues: 'Sprachen', niveaux: 'Niveaus', methode: 'Methode', demarches: 'Deutschland', campus: 'Standorte', inscription: 'Anmeldung' },
  ui: { signup: 'Anmelden', openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', mainNav: 'Hauptnavigation', language: 'Sprache der Website', call: 'Anrufen', freeTest: 'Kostenloser Einstufungstest' },
  hero: {
    eyebrow: 'Die größte Deutschschule Algeriens · seit 2017',
    title: 'Hier schlägt Ihr Projekt *Deutschland* Wurzeln.',
    lead: '**Deutsch**- und **Englisch**kurse von A1 bis C1, offizielles **TestDaF**-Zentrum und kostenlose Begleitung für Ihre nächsten Schritte: Studium, Ausbildung, Arbeit, Chancenkarte.',
    cta: 'Einstufungstest buchen',
    stats: [['4', 'Standorte'], ['A1→C1', 'Intensivkurse'], ['11.6K', 'auf Instagram']],
    testdaf: 'Offizielles',
    hint: 'Tippen Sie auf den Baum 🍂',
    treeAlt: 'Animierter Herbstbaum, das Emblem von EducaTree',
  },
  langs: {
    eyebrow: 'Zwei Sprachen, eine Methode',
    title: 'Wählen Sie Ihre *Sprache*.\nWir kümmern uns um den Rest.',
    items: {
      de: {
        name: 'Deutsch', badge: 'Seit 2017', go: 'Mit Deutsch starten',
        pitch: 'Die größte Deutschschule Algeriens. Vom ersten „Hallo“ bis C1 – mit einer Methode, die auf Ihr Projekt Deutschland zugeschnitten ist.',
        points: ['Intensivkurse A1 → C1', 'Offizielles TestDaF-Prüfungszentrum', 'Vorbereitung auf Studium, Ausbildung, Arbeit', 'Jeden Monat Sprachcafé'],
      },
      en: {
        name: 'Englisch', badge: 'Neu', go: 'Mit Englisch starten',
        pitch: 'Englisch mit derselben EducaTree-Methode: lebendig, strukturiert, mit Fokus aufs Sprechen. Für Studium, Beruf und Reisen.',
        points: ['Niveaus A1 → C1', 'Allgemein- & Business-Englisch', 'Vorbereitung auf internationale Prüfungen', 'Kleine Gruppen, viel Sprechpraxis'],
      },
    },
  },
  levels: {
    eyebrow: 'Ihr Weg',
    title: 'Von den *Wurzeln* bis zu den Früchten:\nfünf Niveaus, A1 → C1.',
    tabs: 'Niveaus', prev: 'Vorheriges Niveau', next: 'Nächstes Niveau', unknown: 'Ich kenne mein Niveau nicht',
    items: [
      { name: 'Einstieg', stage: 'Die Wurzeln', text: 'Sich vorstellen, einfache Alltagssätze verstehen, grundlegende Fragen stellen.' },
      { name: 'Grundlagen', stage: 'Der Stamm', text: 'Über sich und den Beruf sprechen, einkaufen, sich über vertraute Themen austauschen.' },
      { name: 'Mittelstufe', stage: 'Die Äste', text: 'Sich auf Reisen zurechtfinden, Erlebnisse erzählen, eine Meinung einfach begründen. Für viele Anträge das Zielniveau.' },
      { name: 'Fortgeschritten', stage: 'Das Laub', text: 'Komplexe Texte verstehen, fließend diskutieren. Oft gefordert für Studium und Ausbildung.' },
      { name: 'Kompetent', stage: 'Die Früchte', text: 'Sich fließend ausdrücken, im Beruf wie an der Uni. Bereit für den TestDaF.' },
    ],
  },
  why: {
    eyebrow: 'Die EducaTree-Methode',
    title: 'Unsere Methode erweckt\nIhr Projekt Deutschland zum *Leben*.',
    sub: 'Von der Sprache bis zu den Formalitäten: EducaTree begleitet Sie bei jedem Schritt.',
    items: [
      ['Die größte Deutschschule Algeriens', 'Eine nationale Referenz, ganz dem Sprachunterricht gewidmet.'],
      ['4 Standorte', 'Algier Zentrum, Bab Ezzouar, Ben Aknoun und unser neuer Standort in Sétif (Park Mall).'],
      ['Offizielles TestDaF-Zentrum', 'Die internationale Deutschprüfung, anerkannt für Studium und Visum in Deutschland.'],
      ['Von EducaTree ausgebildete Lehrkräfte', 'Laufende pädagogische Begleitung für strukturierten, modernen Unterricht auf hohem Niveau.'],
      ['Die EducaTree-Methode', 'Modern und kreativ, seit 2017 entwickelt und verfeinert. Intensivkurse von A1 bis C1.'],
      ['Kostenlose Begleitung', 'Anerkennung, Studium, Ausbildung, Arbeit, Chancenkarte: Wir führen Sie durch jeden Schritt.'],
    ],
  },
  demarches: {
    eyebrow: 'Ihr Weg nach Deutschland',
    title: '*Kostenlose* Begleitung von A bis Z.',
    sub: 'Die Sprache ist nur der erste Ast. Unsere Berater begleiten Sie bis zur Abreise: Unterlagen, Bewerbungen, Termine, Visumvorbereitung.',
    imgAlt: 'EducaTree-Plakat: Deutschkurse, das Brandenburger Tor im Schnee',
    sticker: 'Berlin\nwartet!',
    items: [
      ['Studium', 'Zulassung, Studienkolleg, Vorbereitung der Unterlagen und des TestDaF.'],
      ['Ausbildung', 'Die duale Berufsausbildung: Stelle finden, bewerben, aufs Gespräch vorbereiten.'],
      ['Arbeit', 'Anerkennung der Abschlüsse und Vorbereitung auf den Job in Deutschland.'],
      ['Chancenkarte', 'Kriterien, Punkte, Unterlagen: Wir prüfen alles gemeinsam mit Ihnen.'],
      ['Anerkennung Medizin', 'Begleitung für medizinische und paramedizinische Berufe.'],
    ],
  },
  beyond: {
    eyebrow: 'Das EducaTree-Erlebnis',
    title: 'Mehr als nur *Unterricht*.',
    sub: 'Bei EducaTree wird Deutsch geübt, geteilt und gelebt.',
    items: [
      ['Sprachcafé', 'Ein Kaffee, tausend Gespräche', 'Mehr üben, frei sprechen, Hemmungen ablegen, das Sprechen stärken.'],
      ['Infotage', 'Finden Sie Ihren Weg', 'Studium, Ausbildung, Anerkennung, Chancenkarte: ein Tag, um alles zu verstehen.'],
      ['Visum-Workshops', 'Verwirklichen Sie Ihr Projekt', 'Unterlagen vorbereiten, Anmeldungen, Begleitung und Expertentipps.'],
      ['Ausflüge', 'Deutsch zum Anfassen', 'Entdeckung, Abenteuer, neue Horizonte, Erinnerungen.'],
    ],
    cafeTitle: 'Nächstes Sprachcafé',
    cafeText: 'Spiele, Gespräche und neue Kontakte auf Deutsch, offen für alle. Willkommen alle!',
    cafeBtn: 'Jetzt anmelden',
  },
  campus: {
    eyebrow: 'Unsere Standorte',
    title: 'Vier Standorte,\neine *Familie*.',
    isNew: 'Neu',
    region: { alger: 'Algier', setif: 'Park Mall' },
    notes: ['Unser erster Standort, mitten in der Stadt.', 'Neue Etage + Sprachcafé auf der Terrasse.', 'Direkt bei den Universitäten im Osten von Algier.', 'Unser neuester Standort.'],
  },
  community: {
    caption: 'Gemeinsam lernen · Gemeinsam wachsen',
    treeAlt: 'Die EducaTree-Baumwand mit Fotos aller Jahrgänge',
    eyebrow: 'Das sagen unsere Lernenden',
    title: 'Hier ist ihr Projekt\n*gewachsen*.',
    google: 'Google-Bewertung (Französisch)',
    motto: ['Unser Motto', 'Gemeinsam lernen, gemeinsam wachsen.'],
    students: 'EducaTree-Lernende',
    gallery: 'Instagram-Beiträge',
    follow: '@educatreedz folgen',
  },
  contact: {
    eyebrow: 'Anmeldung',
    title: 'Säen Sie heute den ersten *Samen*.',
    sub: 'Hinterlassen Sie uns Ihre Kontaktdaten: Ein Berater ruft Sie zurück, vereinbart Ihren kostenlosen Einstufungstest und stellt Ihnen die nächsten Kurse vor.',
    name: 'Vollständiger Name', namePh: 'z. B. Amine Benali',
    phone: 'Telefon', phonePh: '05 / 06 / 07 …',
    lang: 'Sprache', de: 'Deutsch', en: 'Englisch',
    level: 'Niveau', levelUnknown: 'Weiß ich nicht',
    campus: 'Standort',
    submit: 'Einstufungstest buchen',
    note: 'Kostenlos und unverbindlich.',
    doneTitle: 'Danke, {name}!',
    doneText: 'Ihre Anfrage ist angekommen. Ein EducaTree-Berater ruft Sie in Kürze zurück.',
    again: 'Neue Anfrage',
  },
  footer: {
    about: 'Die größte Deutschschule Algeriens. TestDaF-Prüfungszentrum. Visumhilfe.',
    nav: 'Navigation', campus: 'Standorte', contact: 'Kontakt', logoAlt: 'EducaTree-Logo',
  },
};

export const DICTS: Record<Locale, Dict> = { fr, en, de };

export const LangContext = createContext<{ lang: Locale; t: Dict; setLang: (l: Locale) => void }>({
  lang: 'fr', t: fr, setLang: () => {},
});
export const useT = () => useContext(LangContext);

export function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem('educatree-lang');
    if (saved === 'fr' || saved === 'en' || saved === 'de') return saved;
  } catch { /* private mode */ }
  return 'fr';
}

/** *em*, **bold**, \n → <br/> */
export function rich(s: string): ReactNode {
  return s.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/g).map((part, i) => {
    if (part === '\n') return <br key={i} />;
    if (part.startsWith('**')) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
