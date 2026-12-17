/*
 * Copy for the /<rival>-alternative/ pages. The feature differences on those
 * pages are worked out from compare.ts, so they stay in step with /compare;
 * only the words around them live here. Keep every claim checkable against
 * compare.ts and its sources.
 */
import { areas, apps, type Row } from './compare';

export interface Faq {
  q: string;
  a: string;
}

export interface Rival {
  slug: string;
  name: string;
  /** Column in compare.ts: 1 Plex, 2 Emby, 3 Jellyfin. */
  column: number;
  title: string;
  description: string;
  headline: string;
  headlineAccent: string;
  intro: string[];
  /** Who the rival still suits better, in one sentence. */
  stayIf: string;
  moveTitle: string;
  move: string;
  faq: Faq[];
}

const sharedFaq = (name: string): Faq[] => [
  {
    q: 'Is Vora free?',
    a: 'The Vora Media Server is free and always will be, with no account to make with us and no paid tier for the server.',
  },
  {
    q: 'Is Vora open source?',
    a: 'The server and the web app are open source under the AGPL-3.0, and the code is on GitHub. The native apps for phones, TVs and cars are closed source.',
  },
  {
    q: 'What do I need to run it?',
    a: 'A computer or NAS that runs Docker, or an unRAID server, with PostgreSQL alongside. A Windows PC can run the Windows installer instead, with no Docker. The install guide on this site walks through Docker Compose, unRAID and Windows.',
  },
  {
    q: `Can I run Vora next to ${name} while I try it?`,
    a: `Yes. Point Vora at the same media folders. It keeps its own database, so ${name} carries on as it was while you decide.`,
  },
];

export const rivals: Rival[] = [
  {
    slug: 'plex',
    name: 'Plex',
    column: 1,
    title: 'A free Plex alternative — Vora Media Server',
    description:
      'Looking for a Plex alternative? Vora is a free, self-hosted media server with no plex.tv account and no Plex Pass: remote streaming, hardware transcoding, skip intro, live TV recording and synced lyrics included, and your Plex watch history comes with you.',
    headline: 'A Plex alternative',
    headlineAccent: 'with no pass to buy',
    intro: [
      'Vora does what Plex does: it turns the films, shows and music you already own into your own streaming service, at home and away. The difference is what comes in the box.',
      'Streaming your own videos away from home, hardware transcoding, skip intro and credits, live TV recording, subtitle search and synced lyrics all need Plex Pass. In Vora they are part of the free server, there is no plex.tv account to make, and nothing in the app is an advert or a rental.',
    ],
    stayIf:
      'Plex still suits you better if you watch on a Samsung, LG or Vizio TV or a games console, want photo libraries, or rely on its relay to reach your server with nothing to set up.',
    moveTitle: 'Bring your Plex history with you',
    move:
      "Vora's Plex importer copies watch state and ratings for every Plex Home user, so Continue Watching and your ratings are there on day one. Point Vora at the same media folders and run both side by side until you are ready.",
    faq: [
      ...sharedFaq('Plex'),
      {
        q: 'Do I lose my watch history if I leave Plex?',
        a: 'No. The Plex importer brings across what each Plex Home user has watched, how far they got, and their ratings.',
      },
    ],
  },
  {
    slug: 'jellyfin',
    name: 'Jellyfin',
    column: 3,
    title: 'A Jellyfin alternative — Vora Media Server',
    description:
      'Looking for a Jellyfin alternative? Vora is a free, self-hosted media server with podcasts, internet radio, skip intro, single sign-on, smart playlists and Radarr and Sonarr requests built in, not added by plugins. Apps for Apple TV, Roku, Fire TV, Android TV and more.',
    headline: 'A Jellyfin alternative',
    headlineAccent: 'with it all built in',
    intro: [
      'Jellyfin and Vora are both free, and both are open source servers that turn your own files into a streaming service. Where they differ is how much is in the server itself.',
      'Skip intro and credits, subtitle search, single sign-on, LDAP and smart playlists come to Jellyfin through plugins. In Vora they are built in, alongside things Jellyfin does not do at all: podcasts, internet radio, a watchlist that sends requests to Radarr and Sonarr, and discovery beyond your own library.',
    ],
    stayIf:
      'Jellyfin still suits you better if you want native installs on macOS and Linux, photo, book or comic libraries, offline downloads, SyncPlay, or open-source apps as well as an open-source server.',
    moveTitle: 'Try it next to Jellyfin',
    move:
      'Point Vora at the same media folders and let it scan. Vora keeps its own database, so Jellyfin carries on as it was while you compare the two on your own library.',
    faq: sharedFaq('Jellyfin'),
  },
  {
    slug: 'emby',
    name: 'Emby',
    column: 2,
    title: 'A free Emby alternative — Vora Media Server',
    description:
      'Looking for an Emby alternative? Vora is a free, self-hosted media server where the phone apps, live TV and DVR, podcasts, hardware transcoding and synced lyrics need no Emby Premiere. Open-source server and web app.',
    headline: 'An Emby alternative',
    headlineAccent: 'with no Premiere to buy',
    intro: [
      'Emby and Vora both turn your own films, shows and music into a streaming service. Emby keeps a long list behind Emby Premiere: the phone and computer apps, live TV and recording, podcasts, hardware transcoding, synced lyrics and backups.',
      'In Vora all of that is part of the free server. The server and web app are open source, and it adds a watchlist that sends requests to Radarr and Sonarr, single sign-on, and AI playlists and collections, with CarPlay and Android Auto included rather than unlocked.',
    ],
    stayIf:
      'Emby still suits you better if you need native installs on macOS or a NAS, apps for Samsung and LG TVs, Xbox or PS4, or photo, book and comic libraries today.',
    moveTitle: 'Try it next to Emby',
    move:
      'Point Vora at the same media folders and let it scan. Vora keeps its own database, so Emby carries on as it was while you compare the two on your own library.',
    faq: sharedFaq('Emby'),
  },
];

const rows: Row[] = [...areas.flatMap((a) => a.rows), ...apps];

/** Rows where Vora has it outright and the rival lacks it, charges for it, or needs a plugin. */
export const voraLeads = (column: number) =>
  rows.filter((r) => r.cells[0][0] === 'y' && !['y', 'u'].includes(r.cells[column][0]));

/** Rows where the rival has it (free or paid) and Vora lacks it, has part of it, or has it coming. */
export const rivalLeads = (column: number) =>
  rows.filter((r) => ['y', 'pp', 'em'].includes(r.cells[column][0]) && ['n', 's', 'p'].includes(r.cells[0][0]));

/** Screens Vora has an app for. */
export const voraScreens = apps.filter((r) => r.cells[0][0] === 'y').map((r) => r.feature);
