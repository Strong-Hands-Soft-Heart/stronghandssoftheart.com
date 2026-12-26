export const SITE = {
  name: 'Strong Hands, Soft Heart',
  legalName: 'Strong Hands, Soft Heart LLC',
  url: 'https://www.stronghandssoftheart.com',
  description:
    'Games, tools and books, made by one person in Florida. Uplift, a tower-building game free to play in the browser; Cute Dragons X and Rescue Copter X on the way; free, open-source tools; two free bilingual picture books; soap planned for early 2027; and consulting.',
  email: 'hello@stronghandssoftheart.com',
  founder: 'Antonio Rodríguez Martínez',
  founderUrl: 'https://antoniwan.online',
  /** The founder's one ID in structured data; antoniwan.online holds the full Person. */
  founderId: 'https://antoniwan.online/#person',
  github: 'https://github.com/Strong-Hands-Soft-Heart',
};

/**
 * Kit form for soap and launch updates. Paste the form's ID here once it exists.
 * While it is empty, the signup form posts to Formspree instead, and the list is
 * imported into Kit later.
 */
export const KIT_FORM_ID: string = '10021397';

/** Formspree form used by the contact form (and by signups until Kit is set). */
export const FORMSPREE_FORM_ID = 'mzzrdgpe';

/** Google Analytics, the same property as the previous site. */
export const GA_ID = 'G-B11WKDN29L';

export const NAV = [
  { label: 'Games', href: '/games' },
  { label: 'Tools', href: '/tools' },
  { label: 'Books', href: '/books' },
  { label: 'Soap', href: '/soap' },
  { label: 'Consulting', href: '/consulting' },
  { label: 'About', href: '/about' },
] as const;
