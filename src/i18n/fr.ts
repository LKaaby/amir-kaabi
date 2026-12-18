import type { Dictionary } from './en';

export const fr: Dictionary = {
  site: {
    name: 'Amir Kaabi',
    role: 'Ingénieur sécurité · Auteur de CTF · Ingénieur logiciel indépendant',
    location: 'Tunis, Tunisie',
    description:
      'Portfolio, blog et archive CTF d’Amir Kaabi, ingénieur sécurité et ingénieur logiciel indépendant à Tunis, en Tunisie.',
  },
  rss: {
    title: 'Amir Kaabi — Blog (français)',
    label: 'Flux RSS',
  },
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    blog: 'Blog',
    ctfs: 'CTFs',
    projects: 'Projets',
    about: 'À propos',
    cv: 'CV',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skipToContent: 'Aller au contenu',
  },
  theme: {
    toLight: 'Passer au thème clair',
    toDark: 'Passer au thème sombre',
  },
  language: {
    label: 'Langue',
    en: 'English',
    fr: 'Français',
    enShort: 'EN',
    frShort: 'FR',
    writtenIn: {
      en: 'En anglais',
      fr: 'En français',
    },
  },
  footer: {
    navLabel: 'Pied de page',
    sectionsLabel: 'Sections',
    elsewhere: 'Liens',
    email: 'E-mail',
    tagline: 'Ingénieur sécurité, auteur de CTF et ingénieur logiciel indépendant à Tunis, en Tunisie.',
    rights: 'Tous droits réservés.',
    backToTop: 'Retour en haut',
  },
  home: {
    metaTitle: 'Amir Kaabi — Ingénieur sécurité, auteur de CTF et ingénieur logiciel indépendant',
    metaDescription:
      'Portfolio, blog et archive CTF d’Amir Kaabi, ingénieur sécurité et ingénieur logiciel indépendant à Tunis, en Tunisie.',
    intro:
      'Je suis Amir Kaabi, ingénieur sécurité et ingénieur logiciel indépendant à Tunis, en Tunisie. J’ai travaillé au déploiement d’un SOC chez Vectorys Tunisie, effectué un placement chez TUNCERT et je conçois des challenges CTF avec Securinets ISI. Je suis actuellement en Master professionnel (SSII) à l’ISI Ariana.',
    factsLabel: 'En bref',
    facts: [
      { label: 'Basé à', value: 'Tunis, Tunisie' },
      { label: 'Actuellement', value: 'Master professionnel (SSII), ISI Ariana' },
      { label: 'CTF', value: 'Auteur de challenges, Securinets ISI' },
      { label: 'Expérience', value: 'Déploiement SOC, Vectorys Tunisie · Placement, TUNCERT' },
    ],
    actions: {
      projects: 'Voir les projets',
      background: 'Mon parcours',
    },
    sections: {
      work: {
        index: '01',
        label: 'Sélection',
        title: 'Projets à la une',
        intro:
          'Quelques projets que j’ai conçus et développés. Chaque entrée présente ce que fait le projet, sa stack et les liens pour le découvrir.',
        emptyTitle: 'Aucun projet à la une pour le moment',
        emptyBody:
          'Les projets sélectionnés apparaîtront ici dès qu’ils seront prêts. La liste complète se trouve sur la page Projets.',
        emptyLink: 'Voir tous les projets',
      },
      writing: {
        index: '02',
        label: 'Articles',
        title: 'Derniers articles',
        intro: 'Notes sur l’ingénierie sécurité, le développement logiciel et la création de challenges CTF.',
        emptyTitle: 'Aucun article pour le moment',
        emptyBody: 'Les premiers articles apparaîtront ici dès leur publication.',
        emptyLink: 'Visiter le blog',
      },
      ctfs: {
        index: '03',
        label: 'Archive CTF',
        title: 'Challenges',
        intro:
          'Je conçois des challenges CTF avec Securinets ISI. Les challenges publics et leurs solutions ne sont publiés ici qu’une fois l’événement terminé.',
        emptyTitle: 'Aucun challenge publié pour le moment',
        emptyBody: 'Les challenges, indices et solutions apparaîtront ici dès la fin des événements concernés.',
        emptyLink: 'Ouvrir l’archive CTF',
      },
    },
  },
  pages: {
    blog: {
      kicker: 'Articles',
      title: 'Blog',
      description: 'Notes sur l’ingénierie sécurité, le développement logiciel et la création de challenges CTF.',
      metaDescription:
        'Articles d’Amir Kaabi sur l’ingénierie sécurité, le développement logiciel et la création de CTF.',
    },
    ctfs: {
      kicker: 'Archive',
      title: 'Archive CTF',
      description:
        'Challenges que j’ai conçus pour Securinets ISI et d’autres événements, publiés uniquement une fois l’événement terminé.',
      metaDescription:
        'Challenges CTF conçus par Amir Kaabi : descriptions, indices, solutions et fichiers, publiés après la fin des événements.',
    },
    projects: {
      kicker: 'Travaux',
      title: 'Projets',
      description: 'Projets logiciels et de sécurité que j’ai développés, avec leur stack et leurs liens.',
      metaDescription:
        'Projets logiciels et de sécurité d’Amir Kaabi : résumés, stacks techniques, dépôts et démos.',
    },
    about: {
      kicker: 'Profil',
      title: 'À propos',
      description: 'Ingénieur sécurité et ingénieur logiciel indépendant à Tunis, en Tunisie.',
      metaDescription:
        'Parcours et biographie d’Amir Kaabi, ingénieur sécurité, auteur de CTF et ingénieur logiciel indépendant à Tunis.',
    },
    cv: {
      kicker: 'CV',
      title: 'Curriculum vitae',
      description: 'Consultez ou téléchargez mon CV au format PDF.',
      metaDescription: 'Curriculum vitae d’Amir Kaabi, à consulter en ligne ou à télécharger au format PDF.',
    },
  },
  blog: {
    published: 'Publié le',
    updated: 'Mis à jour le',
    readTime: 'min de lecture',
    prev: 'Article précédent',
    next: 'Article suivant',
    paginationLabel: 'Navigation entre les articles',
    back: 'Retour au blog',
    browseTags: 'Voir toutes les étiquettes',
    emptyTitle: 'Aucun article pour le moment',
    emptyBody: 'Les articles apparaîtront ici dès leur publication.',
    tags: {
      label: 'Étiquettes',
      kicker: 'Étiquettes',
      title: 'Étiquettes',
      description: 'Parcourir les articles par sujet.',
      tagKicker: 'Étiquette',
      postCount: '{count} articles',
      postCountOne: '1 article',
      backToTags: 'Toutes les étiquettes',
      emptyTitle: 'Aucune étiquette pour le moment',
      emptyBody: 'Les étiquettes apparaîtront ici dès la publication des premiers articles.',
    },
  },
  ctfs: {
    filtersLabel: 'Filtrer les challenges',
    categoryLabel: 'Catégorie',
    difficultyLabel: 'Difficulté',
    all: 'Toutes',
    reset: 'Réinitialiser les filtres',
    countTemplate: 'Affichés : {shown} sur {total}',
    noResultsTitle: 'Aucun challenge ne correspond à ces filtres',
    noResultsBody: 'Essayez une autre catégorie ou difficulté, ou réinitialisez les filtres.',
    emptyTitle: 'Aucun challenge publié pour le moment',
    emptyBody: 'Les challenges, indices et solutions apparaîtront ici dès la fin des événements.',
    categories: {
      web: 'Web',
      crypto: 'Crypto',
      pwn: 'Pwn',
      reverse: 'Reverse',
      forensics: 'Forensique',
      misc: 'Divers',
    },
    difficulties: {
      easy: 'Facile',
      medium: 'Moyen',
      hard: 'Difficile',
    },
    eventLabel: 'Événement',
    dateLabel: 'Date',
    open: 'Voir le challenge',
    back: 'Retour à l’archive CTF',
    hintsTitle: 'Indices',
    hint: 'Indice',
    reveal: 'Afficher',
    hide: 'Masquer',
    solutionTitle: 'Solution',
    solutionToggle: 'Afficher la solution',
    spoilerNote: 'Attention aux spoilers. Essayez le challenge avant d’ouvrir un indice ou la solution.',
    filesTitle: 'Fichiers',
    fileDownload: 'Télécharger',
    sha256Label: 'SHA-256',
  },
  projects: {
    stackLabel: 'Stack',
    repo: 'Dépôt',
    demo: 'Démo',
    emptyTitle: 'Aucun projet pour le moment',
    emptyBody: 'Les projets apparaîtront ici dès qu’ils seront prêts.',
    newTabNote: 'ouvre un nouvel onglet',
  },
  about: {
    sections: {
      bio: { index: '01', label: 'Profil', title: 'Parcours' },
      timeline: {
        index: '02',
        label: 'Étapes',
        title: 'Chronologie',
        intro: 'Formation, expérience en sécurité et création de challenges CTF.',
      },
    },
    current: 'En cours',
    cvAction: 'Voir mon CV',
  },
  cv: {
    download: 'Télécharger le PDF',
    openTab: 'Ouvrir dans un nouvel onglet',
    viewerTitle: 'Aperçu PDF du CV',
    viewerFallback: 'Votre navigateur ne peut pas afficher les PDF intégrés. Téléchargez le fichier à la place.',
    versions: {
      en: 'Version anglaise',
      fr: 'Version française',
    },
    otherVersionNotice:
      'Le CV n’est pas encore disponible dans votre langue ; la version dans l’autre langue est affichée ci-dessous.',
    missingTitle: 'CV pas encore disponible',
    missingBody: 'Le PDF sera publié ici dès qu’il sera prêt.',
  },
  notFound: {
    metaTitle: 'Page introuvable — Amir Kaabi',
    metaDescription: 'La page demandée est introuvable.',
    label: 'Erreur 404',
    title: 'Page introuvable',
    body: 'La page que vous recherchez n’existe pas ou a été déplacée.',
    home: 'Aller à la page d’accueil',
    blog: 'Lire le blog',
  },
  a11y: {
    brandHome: 'Amir Kaabi — accueil',
  },
};
