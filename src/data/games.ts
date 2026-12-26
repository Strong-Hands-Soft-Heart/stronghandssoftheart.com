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
import corFight from '../assets/games/chronicle-fight.webp';
import corGolden from '../assets/games/chronicle-golden.webp';
import corHorde from '../assets/games/chronicle-horde.webp';
import objectRoom from '../assets/games/object-room.webp';
import objectBurning from '../assets/games/object-burning.webp';
import objectNight from '../assets/games/object-night.webp';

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
  /** A short, muted clip with a poster, played only when the reader presses play. */
  video?: { src: string; poster: string; label: string };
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

/**
 * The Object is an art project, and its own rules say never to name what it is or call it
 * a toy: describe what it does. The words below are from its README.
 */
export const theObject: Game = {
  slug: 'the-object',
  title: 'The Object',
  status: 'Free',
  where: 'In your browser · Also on itch.io',
  summary:
    'An art project. Something liquid, in a white room, in your browser. You can touch it. It remembers you between visits, and that memory lives in your browser and nowhere else. What it does is for you to find out.',
  summaryEs:
    'Un proyecto de arte. Algo líquido, en un cuarto blanco, en tu navegador. Lo puedes tocar. Te recuerda entre visitas, y esa memoria vive en tu navegador y en ningún otro sitio. Lo que hace te toca descubrirlo.',
  facts: [
    'Every shape is an equation and every sound is synthesized',
    'Written in Rust, drawn by a single shader',
  ],
  shots: [
    { src: objectRoom, alt: 'A shining, rainbow-filmed sphere resting in a white room.' },
    {
      src: objectBurning,
      alt: 'Two dark spheres with glowing seams of light, a warm glow between them.',
    },
    {
      src: objectNight,
      alt: 'A clear bubble ringed by smaller bubbles against a night sky full of stars.',
    },
  ],
  href: 'https://the-object.antoniwan.online/',
  linkLabel: 'Touch It',
};

export const upcoming: Game[] = [
  {
    slug: 'cute-dragons-x',
    title: 'Cute Dragons X',
    status: 'In progress',
    where: 'App Store, Steam, itch.io · No date yet',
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
    where: 'App Store, Steam, itch.io · No date yet',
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
  {
    slug: 'chronicle-of-remembrance',
    title: 'Chronicle of Remembrance',
    status: 'In progress',
    where: 'Gamepad first · No date yet',
    summary:
      'A 3D action RPG. You are the Champion, in the Old Wood and the cave under it, against infected wolves, poachers and the dead. Built to be played on a gamepad.',
    summaryEs:
      'Un juego de acción y rol en 3D. Eres el Campeón, en el Bosque Viejo y la cueva debajo, contra lobos infectados, cazadores furtivos y los muertos. Hecho para jugarse con control.',
    facts: ['Pre-alpha'],
    video: {
      src: '/media/chronicle-of-remembrance.mp4',
      poster: '/media/chronicle-of-remembrance-poster.jpg',
      label:
        'Chronicle of Remembrance trailer: a lone campfire found through the fog at night, a camp in amber haze, choosing a man or a woman as your Champion, a fight among giant trees, then the Champion ringed by the dead in a cave, cutting through them with a spinning greatsword. 45 seconds, no sound.',
    },
    shots: [
      {
        src: corHorde,
        alt: "Chronicle of Remembrance: the Champion's greatsword sweeps through a crowd of the dead in a cave, damage numbers flying.",
      },
      {
        src: corGolden,
        alt: 'Chronicle of Remembrance: the Champion standing by a campfire in amber light.',
      },
      {
        src: corFight,
        alt: 'Chronicle of Remembrance: the Champion raises a sword over a wolf in the Old Wood, a red attack warning on the grass.',
      },
    ],
  },
];
