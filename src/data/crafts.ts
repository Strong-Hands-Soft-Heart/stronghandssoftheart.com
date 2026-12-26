import type { IconName } from '../components/icons';

/**
 * The lines of work, in the order the home page lists them. Status uses the design
 * system's exact vocabulary: Available, Free, In progress, Planned (with a date), Paused
 * (with since when), Retired. A line that holds several things says so in words.
 */
export interface Craft {
  icon: IconName;
  title: string;
  status: string;
  body: string;
  /** A line of work with no page of its own has no link. */
  href?: string;
}

export const crafts: Craft[] = [
  {
    icon: 'gamepad-2',
    title: 'Games',
    status: 'Free and in progress',
    body: 'Uplift and The Object, free to play in the browser today. Cute Dragons X, Rescue Copter X and Chronicle of Remembrance are in progress.',
    href: '/games',
  },
  {
    icon: 'wrench',
    title: 'Tools',
    status: 'Free and in progress',
    body: 'Sky First Oil Painting, Keys Wizard and Peak Hold, free and open source. Fermata and Jam Buddy X are in progress.',
    href: '/tools',
  },
  {
    icon: 'book-open',
    title: 'Books',
    status: 'Free',
    body: 'Two short picture books, free to read in English and Spanish.',
    href: '/books',
  },
  {
    icon: 'headphones',
    title: 'Music',
    status: 'In progress',
    body: 'Metal albums, recorded with friends; I play guitar. Nothing is released yet. When I practise, Jam Buddy X plays the drums.',
  },
  {
    icon: 'beaker',
    title: 'Soap',
    status: 'Planned: early 2027',
    body: 'Cold-process soap, made in small batches in Florida. Not for sale yet.',
    href: '/soap',
  },
  {
    icon: 'code',
    title: 'Consulting',
    status: 'Available',
    body: 'AI enablement, architecture, hands-on engineering and advisory, with frontier models in the work every day.',
    href: '/consulting',
  },
];
