import type { IconName } from '../components/icons';
import type { Shot } from './games';
import skyStudio from '../assets/tools/skyfirst-studio.webp';
import skyLake from '../assets/tools/skyfirst-lake.jpg';
import skyDusk from '../assets/tools/skyfirst-dusk.jpg';
import keysWait from '../assets/tools/keyswizard-wait.webp';
import peakHold from '../assets/tools/peakhold-light.webp';
import fermataLibrary from '../assets/tools/fermata-1.webp';
import fermataTab from '../assets/tools/fermata-2.webp';
import fermataTuner from '../assets/tools/fermata-4.webp';
import jamSetUp from '../assets/tools/jam-buddy-x-2.webp';
import jamMetal from '../assets/tools/jam-buddy-x-3.webp';

/**
 * Free and open-source tools, and the apps on the way. Facts come from each tool's own
 * README; pictures are screenshots of the tools. Antonio picked the list on
 * December 26, 2026. Spanish lines were drafted by Claude for Antonio to rewrite.
 */
export interface Tool {
  slug: string;
  icon: IconName;
  title: string;
  status: string;
  /** Platform and license, in a few words. */
  meta: string;
  summary: string;
  summaryEs: string;
  shots: Shot[];
  /** A short, muted clip with a poster, played only when the reader presses play. */
  video?: { src: string; poster: string; label: string };
  href?: string;
  linkLabel?: string;
  source?: string;
}

export const tools: Tool[] = [
  {
    slug: 'sky-first',
    icon: 'paintbrush',
    title: 'Sky First Oil Painting',
    status: 'Free',
    meta: 'In the browser · Open source (MIT)',
    summary:
      'An oil painting simulator for practising wet-on-wet landscapes. Mix paint on a palette, load a brush, and follow a guided painting step by step, or paint freely. Works with a touchpad, a mouse, or touch on a phone.',
    summaryEs:
      'Un simulador de pintura al óleo para practicar paisajes húmedo sobre húmedo. Mezcla en la paleta, carga el pincel y sigue una pintura guiada paso a paso, o pinta libremente. Funciona con trackpad, ratón o el toque en un teléfono.',
    shots: [
      {
        src: skyStudio,
        alt: 'The Sky First studio: a blank canvas, eight brushes and knives, the 2-inch brush up close, and a palette of thirteen paints.',
      },
      { src: skyLake, alt: 'A mountain lake painted in Sky First, the first guided painting.' },
      {
        src: skyDusk,
        alt: 'An evening glow over a lake, painted in Sky First, the second guided painting.',
      },
    ],
    href: 'https://wet-on-wet-studio.stronghandssoftheart.com',
    linkLabel: 'Open Sky First',
    source: 'https://github.com/antoniwan/wet-on-wet-studio',
  },
  {
    slug: 'fermata',
    icon: 'music',
    title: 'Fermata',
    status: 'In progress',
    meta: 'Coming to the Mac · No date yet',
    summary:
      'Practise songs on piano or guitar. Fermata reads your own song library, shows your part as falling notes, notation or tab, and listens to a MIDI keyboard or a guitar. In Wait mode the song holds until you play the right notes. Your songs never leave the Mac.',
    summaryEs:
      'Practica canciones en piano o guitarra. Fermata lee tu propia biblioteca de canciones, te enseña tu parte como notas que caen, partitura o tablatura, y escucha un teclado MIDI o una guitarra. En el modo Esperar, la canción se detiene hasta que toques las notas correctas. Tus canciones nunca salen de la Mac.',
    shots: [
      {
        src: fermataLibrary,
        alt: 'The Fermata library in dark mode: songs with tempo, length, last played and best speed, and a card to go on from bars 9 to 10 at 80%.',
        contain: true,
      },
      {
        src: fermataTab,
        alt: 'Fermata tab view during practice: two bars looped, the current note circled in orange.',
        contain: true,
      },
      {
        src: fermataTuner,
        alt: 'The Fermata tuner showing the A string in tune, with a cents meter and a button for each string.',
        contain: true,
      },
    ],
  },
  {
    slug: 'jam-buddy-x',
    icon: 'music',
    title: 'Jam Buddy X',
    status: 'In progress',
    meta: 'Not available yet',
    summary:
      'A jamming buddy for when I play guitar or piano. For now it is a drummer that follows along: pick a song form, a beat and a kit, and it plays the parts with you and fills into the next one.',
    summaryEs:
      'Un compañero para jammear cuando toco guitarra o piano. Por ahora es un baterista que te sigue: escoge la forma de la canción, el ritmo y la batería, y toca las partes contigo y hace el fill hacia la próxima.',
    shots: [
      {
        src: jamMetal,
        alt: 'Jam Buddy X in a metal song: beat 4 of the toms part, with gallop coming next.',
        contain: true,
      },
      {
        src: jamSetUp,
        alt: 'The Jam Buddy X set-up sheet: song forms, twelve beat families, kits, fills and feel.',
        contain: true,
      },
    ],
    video: {
      src: '/media/jam-buddy-x.mp4',
      poster: '/media/jam-buddy-x-poster.jpg',
      label:
        'Jam Buddy X walking through a song: the beat counter ticks through the intro and fills into the verse. 20 seconds, no sound.',
    },
  },
  {
    slug: 'keys-wizard',
    icon: 'music',
    title: 'Keys Wizard',
    status: 'Free',
    meta: 'In the browser · Open source (MIT)',
    summary:
      'Learn a song on a MIDI keyboard in the browser. Open a MIDI, Guitar Pro, MusicXML or text tab file, and the notes fall onto a keyboard on the screen. The song waits at each note until you play it. Fermata will replace it; it stays online and gets fixes.',
    summaryEs:
      'Aprende una canción en un teclado MIDI desde el navegador. Abre un archivo MIDI, Guitar Pro, MusicXML o de tablatura, y las notas caen sobre un teclado en la pantalla. La canción espera en cada nota hasta que la toques. Fermata la va a reemplazar; sigue en línea y recibe arreglos.',
    shots: [
      {
        src: keysWait,
        alt: 'Keys Wizard in Wait mode: notes falling onto an on-screen keyboard, paused at the next note.',
      },
    ],
    href: 'https://keys.antoniwan.online',
    linkLabel: 'Open Keys Wizard',
    source: 'https://github.com/antoniwan/keys-wizard',
  },
  {
    slug: 'peak-hold',
    icon: 'headphones',
    title: 'Peak Hold',
    status: 'Free',
    meta: 'Windows and Mac · Open source (MIT) · Build from source',
    summary:
      'A desktop decibel meter. It listens to your microphone, holds the loudest level it has heard until you reset it, and lives in the tray or the menu bar. Readings are estimates; tune it against a real meter.',
    summaryEs:
      'Un medidor de decibeles para la computadora. Escucha tu micrófono, guarda el nivel más alto que ha oído hasta que lo reinicies, y vive en la bandeja o en la barra de menú. Las lecturas son aproximadas; ajústalo con un medidor de verdad.',
    shots: [
      {
        src: peakHold,
        alt: 'Peak Hold: a peak of 88.9 dB held from a door slam, a live level bar at 40 dB, and a 30-second history graph.',
        contain: true,
      },
    ],
    source: 'https://github.com/antoniwan/peak-hold',
  },
];
