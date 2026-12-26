import type { ImageMetadata } from 'astro';
import upliftDusk from '../assets/games/uplift-whole-dusk.webp';
import upliftElevators from '../assets/games/uplift-elevators-sky-lobby.webp';
import upliftGrowing from '../assets/games/uplift-growing-floor-by-floor.webp';
import upliftGarden from '../assets/games/uplift-people-garden.webp';
import cdxMeadow from '../assets/games/cdx-fly-meadow.jpg';
import cdxCastle from '../assets/games/cdx-fly-castle.jpg';
import cdxUndersea from '../assets/games/cdx-undersea.jpg';
import rcxPad from '../assets/games/rescue-copter-x-1.webp';
import rcxTown from '../assets/games/rescue-copter-x-2.webp';
import rcxWinch from '../assets/games/rescue-copter-x-3.webp';

/**
 * The games SH&SH makes and publishes. Facts come from each game's own repository and
 * site; pictures are frames from the games themselves. Spanish lines were drafted by
 * Claude (December 26, 2026) for Antonio to rewrite.
 */
export interface Shot {
  src: ImageMetadata;
  alt: string;
  /** Show the whole picture instead of filling the frame (a tall window, for example). */
  contain?: boolean;
}

export interface Game {
  slug: string;
  title: string;
  status: string;
  /** Where it plays or will play, in a few words. */
  where: string;
  summary: string;
  summaryEs: string;
  facts: string[];
  shots: Shot[];
  href?: string;
  linkLabel?: string;
}

/** Uplift is the game people play today, so it leads every page it is on. */
export const uplift: Game & { playHref: string; aboutHref: string } = {
  slug: 'uplift',
  title: 'Uplift',
  status: 'In progress',
  where: 'In your browser',
  summary:
    'A cozy tower-building game. Build a tower floor by floor, keep its people moving with stairs, escalators and elevators, and give them what they need nearby. There is no money to run out of and no penalty, only the best tower you can make.',
  summaryEs:
    'Un juego tranquilo de construir torres. Levanta tu torre piso por piso, mantén a su gente en movimiento con escaleras, escaleras eléctricas y ascensores, y dales lo que necesitan cerca. No se te acaba el dinero y no hay castigos: solo la mejor torre que puedas hacer.',
  facts: [
    'Free to play while I test it',
    'Plays in the browser on a computer or a tablet',
    'In nine languages, Spanish and English included',
    'Send feedback from the menu in the game',
  ],
  shots: [
    {
      src: upliftDusk,
      alt: 'Three Uplift towers joined by sky bridges at dusk, every floor lit and full.',
    },
    {
      src: upliftElevators,
      alt: 'A close view of an Uplift tower: offices, gardens and shops on both sides of an elevator shaft with cars moving.',
    },
    { src: upliftGrowing, alt: 'An Uplift tower growing floor by floor on an open lot.' },
    { src: upliftGarden, alt: 'People walking through a garden floor inside an Uplift tower.' },
  ],
  href: 'https://uplifttowergame.com',
  linkLabel: 'Play Uplift',
  playHref: 'https://uplifttowergame.com/play/',
  aboutHref: 'https://uplifttowergame.com/about',
};

export const STORES = 'For the App Store, Steam and itch.io. No release date yet.';

export const upcoming: Game[] = [
  {
    slug: 'cute-dragons-x',
    title: 'Cute Dragons X',
    status: 'In progress',
    where: 'App Store, Steam, itch.io',
    summary:
      'A cozy 3D dragon game for kids. Make your own little dragon, fly, hug, race, and build a home with your friends. No fighting and no losing.',
    summaryEs:
      'Un juego de dragones en 3D para niños. Crea tu propio dragoncito, vuela, abraza, compite y construye un hogar con tus amigos. Sin peleas y sin perder.',
    facts: [
      'English and Spanish',
      'Two players on one computer, or together on the home network',
      'Made with my family',
    ],
    shots: [
      {
        src: cdxMeadow,
        alt: 'A purple dragon flies over flower hills, sunflowers and mushrooms in Cute Dragons X.',
      },
      { src: cdxCastle, alt: 'A dragon flies past floating cloud islands and a rainbow.' },
      { src: cdxUndersea, alt: 'A dragon on the sea floor among jellyfish and coral.' },
    ],
    href: 'https://cute-dragons-x.vercel.app',
    linkLabel: 'Meet the Dragons',
  },
  {
    slug: 'rescue-copter-x',
    title: 'Rescue Copter X',
    status: 'In progress',
    where: 'App Store, Steam, itch.io',
    summary:
      'An arcade helicopter rescue game. Winch people off roofs, hilltops, beaches and rafts, fly them home, put out fires, and spend your pay on a better copter. Lives saved is the score. The crew never carries weapons.',
    summaryEs:
      'Un juego de rescate en helicóptero. Sube con el winche a la gente atrapada en techos, lomas, playas y balsas, llévala a casa, apaga fuegos y usa tu paga para mejorar el helicóptero. La puntuación son las vidas que salvas. La tripulación nunca lleva armas.',
    facts: [
      'Keyboard or gamepad',
      'Three ways to fly: Relaxed, Standard or Realistic',
      'Floods, fires, storms and mudslides to answer',
    ],
    shots: [
      {
        src: rcxWinch,
        alt: 'Rescue Copter X: the orange helicopter hovers over open sea, winching a person up from a life raft, volcanic islands behind.',
      },
      {
        src: rcxTown,
        alt: 'Rescue Copter X in play: flying over the island town with a radio call from dispatch, a minimap, and fuel and hull gauges.',
      },
      {
        src: rcxPad,
        alt: 'Rescue Copter X: the rescue helicopter on its pad by the hangar, the town and its clock tower behind.',
      },
    ],
  },
];
