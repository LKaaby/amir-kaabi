import type { Locale } from '../i18n/config';

export interface TimelineItem {
  title: string;
  org: string;
  period?: string;
  current?: boolean;
  description: string;
}

export interface AboutContent {
  bio: string[];
  timeline: TimelineItem[];
}

export const ABOUT: Record<Locale, AboutContent> = {
  en: {
    bio: [
      "I'm a security engineer and freelance software engineer based in Tunis, Tunisia. I've worked on SOC deployment at Vectorys Tunisie and completed a placement at TUNCERT, and I author CTF challenges with Securinets ISI.",
      "I graduated in computer science from ISI Ariana and I'm currently completing a Professional Master's (SSII) at ISI Ariana. Alongside my studies, I work as a freelance software engineer.",
    ],
    timeline: [
      {
        title: "Professional Master's (SSII)",
        org: 'ISI Ariana',
        current: true,
        description: "Currently completing a Professional Master's (SSII) at ISI Ariana.",
      },
      {
        title: 'CTF Challenge Author',
        org: 'Securinets ISI',
        current: true,
        description: 'Authoring CTF challenges for competitions with Securinets ISI.',
      },
      {
        title: 'Placement',
        org: 'TUNCERT',
        description: 'Completed a placement at TUNCERT.',
      },
      {
        title: 'SOC Deployment Internship',
        org: 'Vectorys Tunisie',
        description: 'Worked on SOC deployment at Vectorys Tunisie.',
      },
      {
        title: 'Computer Science Graduate',
        org: 'ISI Ariana',
        description: 'Graduated in computer science from ISI Ariana.',
      },
    ],
  },
  fr: {
    bio: [
      'Je suis ingénieur sécurité et ingénieur logiciel indépendant basé à Tunis, en Tunisie. J’ai travaillé au déploiement d’un SOC chez Vectorys Tunisie, effectué un placement chez TUNCERT et je conçois des challenges CTF avec Securinets ISI.',
      'Je suis diplômé en informatique de l’ISI Ariana et je suis actuellement en Master professionnel (SSII) à l’ISI Ariana. En parallèle de mes études, je travaille comme ingénieur logiciel indépendant.',
    ],
    timeline: [
      {
        title: 'Master professionnel (SSII)',
        org: 'ISI Ariana',
        current: true,
        description: 'Actuellement en Master professionnel (SSII) à l’ISI Ariana.',
      },
      {
        title: 'Auteur de challenges CTF',
        org: 'Securinets ISI',
        current: true,
        description: 'Conception de challenges CTF pour des compétitions avec Securinets ISI.',
      },
      {
        title: 'Placement',
        org: 'TUNCERT',
        description: 'Placement effectué chez TUNCERT.',
      },
      {
        title: 'Stage de déploiement SOC',
        org: 'Vectorys Tunisie',
        description: 'Participation au déploiement d’un SOC chez Vectorys Tunisie.',
      },
      {
        title: 'Diplôme en informatique',
        org: 'ISI Ariana',
        description: 'Diplômé en informatique de l’ISI Ariana.',
      },
    ],
  },
};
