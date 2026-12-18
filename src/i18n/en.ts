export const en = {
  site: {
    name: 'Amir Kaabi',
    role: 'Security Engineer · CTF Author · Freelance Software Engineer',
    location: 'Tunis, Tunisia',
    description:
      'Portfolio, blog and CTF archive of Amir Kaabi, security engineer and freelance software engineer in Tunis, Tunisia.',
  },
  nav: {
    label: 'Primary',
    home: 'Home',
    blog: 'Blog',
    ctfs: 'CTFs',
    projects: 'Projects',
    about: 'About',
    cv: 'CV',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  language: {
    label: 'Language',
    en: 'English',
    fr: 'Français',
    enShort: 'EN',
    frShort: 'FR',
  },
  footer: {
    navLabel: 'Footer',
    sectionsLabel: 'Sections',
    elsewhere: 'Elsewhere',
    email: 'Email',
    tagline: 'Security engineer, CTF author and freelance software engineer in Tunis, Tunisia.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
  home: {
    metaTitle: 'Amir Kaabi — Security Engineer, CTF Author & Freelance Software Engineer',
    metaDescription:
      'Portfolio, blog and CTF archive of Amir Kaabi, security engineer and freelance software engineer in Tunis, Tunisia.',
    intro:
      "I'm Amir Kaabi, a security engineer and freelance software engineer in Tunis, Tunisia. I've worked on SOC deployment at Vectorys Tunisie, completed a placement at TUNCERT and author CTF challenges with Securinets ISI. I'm currently completing a Professional Master's in SSII at ISI Ariana.",
    factsLabel: 'At a glance',
    facts: [
      { label: 'Based in', value: 'Tunis, Tunisia' },
      { label: 'Currently', value: "Professional Master's (SSII), ISI Ariana" },
      { label: 'CTF', value: 'Challenge author, Securinets ISI' },
      { label: 'Experience', value: 'SOC deployment, Vectorys Tunisie · Placement, TUNCERT' },
    ],
    actions: {
      projects: 'View projects',
      background: 'My background',
    },
    sections: {
      work: {
        index: '01',
        label: 'Selected work',
        title: 'Featured projects',
        intro:
          "A few things I've designed and built. Each entry lists what the project does, the stack behind it and where to find it.",
        emptyTitle: 'No featured projects yet',
        emptyBody:
          'Selected projects will appear here as they are ready. The full list lives on the projects page.',
        emptyLink: 'Browse all projects',
      },
      writing: {
        index: '02',
        label: 'Writing',
        title: 'Latest posts',
        intro: 'Notes on security engineering, software and authoring CTF challenges.',
        emptyTitle: 'No posts yet',
        emptyBody: 'The first posts will appear here when they are published.',
        emptyLink: 'Visit the blog',
      },
      ctfs: {
        index: '03',
        label: 'CTF archive',
        title: 'Challenges',
        intro:
          'I author CTF challenges with Securinets ISI. Public challenges and their solutions are published here only after the event has ended.',
        emptyTitle: 'No challenges published yet',
        emptyBody: 'Challenges, hints and solutions will appear here once their events are over.',
        emptyLink: 'Open the CTF archive',
      },
    },
  },
  pages: {
    blog: {
      kicker: 'Writing',
      title: 'Blog',
      description: 'Notes on security engineering, software and authoring CTF challenges.',
      metaDescription: 'Articles by Amir Kaabi on security engineering, software and CTF authoring.',
    },
    ctfs: {
      kicker: 'Archive',
      title: 'CTF archive',
      description:
        "Challenges I've authored for Securinets ISI and other events, published only after each event has ended.",
      metaDescription:
        'CTF challenges authored by Amir Kaabi: descriptions, hints, solutions and files, published after each event ends.',
    },
    projects: {
      kicker: 'Work',
      title: 'Projects',
      description: "Software and security projects I've built, with the stack and links for each one.",
      metaDescription:
        'Software and security projects by Amir Kaabi: summaries, stacks, repositories and demos.',
    },
    about: {
      kicker: 'Profile',
      title: 'About',
      description: 'Security engineer and freelance software engineer in Tunis, Tunisia.',
      metaDescription:
        'Background and biography of Amir Kaabi, security engineer, CTF author and freelance software engineer in Tunis.',
    },
    cv: {
      kicker: 'CV',
      title: 'Curriculum vitae',
      description: 'View or download my CV as a PDF.',
      metaDescription: 'Curriculum vitae of Amir Kaabi, available to view online or download as a PDF.',
    },
  },
  stub: {
    label: 'In preparation',
    blog: 'Posts are being prepared. They will appear here as soon as they are published.',
    ctfs:
      'The archive is being prepared. Challenges, hints and solutions will be added after their events have ended.',
    projects: 'The project list is being prepared.',
    about: 'The full biography and timeline will be added here.',
    cv: 'The CV will be available here as a PDF.',
    backHome: 'Back to home',
  },
  notFound: {
    metaTitle: 'Page not found — Amir Kaabi',
    metaDescription: 'The page you requested could not be found.',
    label: 'Error 404',
    title: 'Page not found',
    body: "The page you're looking for doesn't exist or has moved.",
    home: 'Go to the home page',
    blog: 'Read the blog',
  },
  a11y: {
    brandHome: 'Amir Kaabi — home',
  },
};

export type Dictionary = typeof en;
