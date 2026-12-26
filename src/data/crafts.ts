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
  href: string;
}

export const crafts: Craft[] = [
  {
    icon: 'gamepad-2',
    title: 'Games',
    status: 'In progress',
    body: 'Uplift, a tower-building game you can play in the browser today. Cute Dragons X and Rescue Copter X are in progress for the App Store, Steam and itch.io.',
    href: '/games',
  },
  {
    icon: 'wrench',
    title: 'Tools',
    status: 'Free',
    body: 'Sky First Oil Painting, for practising landscapes in the browser; Keys Wizard and Peak Hold, free and open source. Fermata, a Mac app for practising songs, and Jam Buddy X, a drummer that plays along, are in progress.',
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
    body: 'Architecture, AI enablement, hands-on engineering and advisory. When a project needs more than me, I bring in people I know.',
    href: '/consulting',
  },
];

/** Music gets one quiet line, not a row. */
export const music = {
  icon: 'headphones' as IconName,
  title: 'Music',
  status: 'In progress',
  body: 'I record metal albums with friends. Nothing is released here yet.',
};
