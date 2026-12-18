export const SITE_URL = 'https://amir-kaabi.vercel.app';

export interface SocialLinks {
  github: string | null;
  linkedin: string | null;
  email: string | null;
}

export interface SiteConfig {
  name: string;
  url: string;
  location: string;
  social: SocialLinks;
}

export const SITE: SiteConfig = {
  name: 'Amir Kaabi',
  url: SITE_URL,
  location: 'Tunis, Tunisia',
  social: {
    github: null,
    linkedin: null,
    email: null,
  },
};
