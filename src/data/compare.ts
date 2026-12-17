/*
 * Data for /compare: Vora next to Plex, Emby, Jellyfin and Silo.
 *
 * Every cell is [status, note]. Vora's column comes from its own source code;
 * the others from their websites, docs, release notes and forums on the date
 * in `checked`. Update that date whenever a column is re-checked.
 */

export type Code =
  | 'y' // yes
  | 'n' // no
  | 'p' // partly
  | 'g' // plugin
  | 'u' // not confirmed
  | 'pp' // needs Plex Pass
  | 'em' // needs Emby Premiere
  | 'b' // beta
  | 's'; // coming soon to Vora

export type Cell = readonly [Code, string?];

export interface Row {
  feature: string;
  hint?: string;
  cells: readonly Cell[];
}

export interface Area {
  id: string;
  name: string;
  rows: Row[];
}

interface Mark {
  label: string;
  cls: string;
  pill?: boolean;
  icon?: string;
}

export const checked = '2 December 2026';

/** Column order for the feature table and the apps table. */
export const servers = ['Vora', 'Plex', 'Emby', 'Jellyfin', 'Silo'] as const;

export const marks: Record<Code, Mark> = {
  y: { label: 'Yes', cls: 'yes', icon: 'M5 12.5l4.5 4.5L19 7.5' },
  n: { label: 'No', cls: 'no', icon: 'M7 12h10' },
  p: { label: 'Partly', cls: 'part', icon: 'M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17zM12 3.5v17' },
  g: { label: 'Plugin', cls: 'plugin', icon: 'M9 3v4M15 3v4M6.5 7h11v4a5.5 5.5 0 0 1-11 0zM12 16.5V21' },
  u: { label: 'Not confirmed', cls: 'unknown', icon: 'M9.2 9a2.8 2.8 0 1 1 4 2.5c-.7.4-1.2 1-1.2 1.8v.7M12 17.6v.1' },
  pp: { label: 'Plex Pass', cls: 'paid', pill: true },
  em: { label: 'Premiere', cls: 'paid', pill: true },
  b: { label: 'Beta', cls: 'beta', pill: true },
  s: { label: 'Coming soon', cls: 'soon', pill: true },
};

const row = (feature: string, hint: string, ...cells: Cell[]): Row => ({
  feature,
  hint: hint || undefined,
  cells,
});

/** True when every server has the same status, so "hide matching rows" can drop it. */
export const sameEverywhere = (r: Row) => r.cells.every((c) => c[0] === r.cells[0][0]);

// Columns: Vora, Plex, Emby, Jellyfin, Silo
export const areas: Area[] = [
  {
    id: 'cost',
    name: 'Cost & openness',
    rows: [
      row('Price', '', ['y', 'The server is free, and always will be'], ['pp', 'Free tier; $6.99 a month, $69.99 a year or $749.99 lifetime'], ['em', 'Free server; $4.99 a month, $54 a year or $119 lifetime'], ['y', 'Free'], ['y', 'Free']),
      row('Open source', '', ['p', 'Server and web app (AGPL-3.0); the native apps are closed'], ['n', 'Closed source'], ['n', 'Closed since 2018'], ['y', 'Server and apps (GPL)'], ['y', 'Server and apps (AGPL)']),
      row('No account with the maker', '', ['y', 'Nothing to sign up for'], ['n', 'plex.tv account required'], ['y', 'Emby Connect is optional'], ['y'], ['y']),
      row('No ads or promoted content', '', ['y'], ['n', 'Free films, live channels and rentals in the app; can be hidden'], ['y'], ['y'], ['y']),
      row('No usage tracking', '', ['y', 'No analytics ¹'], ['p', 'Optional data collection, with opt-outs'], ['y', 'No telemetry; Premiere checks each device online'], ['y', 'No phone-home'], ['y', 'No analytics; crash reports are opt-in']),
    ],
  },
  {
    id: 'run',
    name: 'Running it',
    rows: [
      row('Where the server runs', '', ['p', 'Docker (x86-64, ARM64), unRAID and a Windows installer'], ['y', 'Windows, macOS, Linux, NAS, Docker'], ['y', 'Windows, macOS, Linux, NAS, Docker, ARM'], ['y', 'Windows, macOS, Linux, NAS, Docker'], ['p', 'Docker on Linux (x86-64, ARM64)']),
      row('Hardware transcoding', '', ['y', 'NVIDIA, Intel and AMD; Rockchip being tested'], ['pp', 'Intel, NVIDIA and Apple; AMD as is'], ['em', 'Intel, NVIDIA and AMD; Apple in beta'], ['y', 'Every major GPU vendor'], ['y', 'NVIDIA, Intel, AMD and Apple']),
      row('Spare machines share transcoding', '', ['y', 'Built in, with a worker image or a Windows worker installer'], ['n', 'Community add-on (ClusterPlex)'], ['b', 'OmniTranscode, in beta since Dec 2026'], ['n', 'Community add-on (rffmpeg)'], ['y', 'Built in, with transcode nodes']),
      row('Reaching it from outside', 'How a phone on mobile data finds your server', ['y', 'Opens the router port for you, or use your own reverse proxy; no relay'], ['y', 'Plex relay, no setup; relay is capped at 1–2 Mbps'], ['y', 'Opens the router port, or your own reverse proxy; no relay'], ['p', 'Your own reverse proxy or VPN'], ['p', 'Reverse proxy, or a Tailscale plugin (beta)']),
      row('Your own videos away from home', '', ['y', 'No extra pass needed'], ['pp', 'Or a Remote Watch Pass, $2.99 a month'], ['p', 'Free on web and TV apps; phone apps need Premiere'], ['y', 'Free'], ['y', 'Free']),
      row('Plugins', '', ['y', 'Plugin system, 38 built-in providers'], ['n', 'Retired; custom metadata providers only'], ['y', 'Built-in catalogue'], ['y', 'Open plugin repositories'], ['y', 'Go SDK and a community catalogue']),
      row('Backups', '', ['y', 'Scheduled, restore in place'], ['y', 'Database backup task'], ['em', 'Backup and restore plugin'], ['y', 'Built in since 10.11'], ['y', 'Nightly, keeps seven']),
      row('Import from another server', '', ['p', 'Plex watch history and ratings'], ['n'], ['n', 'Third-party scripts only'], ['n'], ['y', 'Plex, Jellyfin and Emby watch history']),
    ],
  },
  {
    id: 'lib',
    name: 'Libraries',
    rows: [
      row('Films and shows', '', ['y', 'Extras and multiple editions'], ['y'], ['y'], ['y'], ['y']),
      row('Music', '', ['y'], ['y'], ['y'], ['y'], ['n', 'Not planned for 1.0']),
      row('Podcasts', '', ['y', 'Subscribe and stream'], ['n', 'Dropped in 2022'], ['em'], ['n'], ['n', 'Scanned, but no app plays them']),
      row('Internet radio', '', ['y', 'Thousands of stations'], ['n'], ['p', 'Workarounds with .strm files or M3U'], ['n'], ['n']),
      row('Live TV', '', ['y', 'Tuners and IPTV'], ['p', 'Tuners only, no IPTV'], ['em', 'Tuners and IPTV'], ['y', 'Tuners and IPTV'], ['n', 'Ruled out by design']),
      row('Home videos', '', ['y', 'Own library type, posters from frames'], ['y'], ['y'], ['y'], ['p', 'Unmatched items only']),
      row('Photos', '', ['s', 'Photo libraries are coming'], ['y'], ['y'], ['y'], ['n']),
      row('Books, comics and audiobooks', '', ['s', 'Books, comics and audiobooks are coming'], ['p', 'Audiobooks through a music library'], ['y', 'Web reader for books and comics'], ['y', 'Books and comics; audiobooks partly'], ['b', 'Audiobooks, ebooks and comics']),
    ],
  },
  {
    id: 'play',
    name: 'Playback',
    rows: [
      row('Direct play, remux or transcode, per device', '', ['y', 'Scores every version and track, and logs why'], ['y'], ['y'], ['y'], ['y', 'No automatic quality switching']),
      row('HDR to SDR tone mapping', '', ['y', 'On the GPU or the CPU'], ['pp'], ['em'], ['y'], ['y']),
      row('Dolby Vision', '', ['y', 'Per profile: Dolby Vision where the player decodes it, else HDR10; profile 5 tone-mapped'], ['p', '7 and 8 fall back to HDR10; no profile 5 tone mapping'], ['p', '7 and 8 fall back to HDR10; profile 5 in beta'], ['y', 'Profiles 5 and 8 tone-mapped'], ['y', 'Profile 7 converted to 8.1']),
      row('Skip intro and credits', '', ['y', 'Also recaps, previews and post-credits scenes; editable markers, or TheIntroDB'], ['pp', 'Intro and credits'], ['em', 'Intro detection; credits by plugin'], ['g', 'Detection by plugin'], ['y', 'Editable markers']),
      row('Scrub thumbnails', '', ['y'], ['y'], ['y'], ['y'], ['b']),
      row('Subtitle search', '', ['y', 'OpenSubtitles, for any profile'], ['pp', 'The server owner needs it'], ['g', 'OpenSubtitles plugin; searching from the player needs Premiere'], ['g', 'OpenSubtitles plugin'], ['y', 'Three providers, auto-sync, AI subtitles']),
      row('Chapters', '', ['n', 'Not in the players yet'], ['y'], ['y'], ['y'], ['p', 'Web only']),
      row('Offline downloads', '', ['s'], ['pp'], ['em'], ['y', 'Free; depends on the app'], ['y', 'iPhone and Android']),
      row('Watch together', '', ['n'], ['p', 'Web only; gone from the new TV apps'], ['n', 'Promised, not shipped'], ['y', 'SyncPlay'], ['b', 'Watch Party']),
    ],
  },
  {
    id: 'live',
    name: 'Live TV & DVR',
    rows: [
      row('HDHomeRun tuners', '', ['y'], ['y', 'Watching is free'], ['em'], ['y'], ['n']),
      row('IPTV playlists', '', ['y', 'M3U and Xtream Codes logins'], ['n', 'Needs a stand-in tuner such as Threadfin'], ['em', 'M3U'], ['y', 'M3U'], ['n']),
      row('Programme guide', '', ['y', 'XMLTV, Xtream and Silicondust'], ['y', 'Plex guide or XMLTV'], ['em', 'Emby guide data or XMLTV'], ['y', 'XMLTV or Schedules Direct'], ['n']),
      row('Recording (DVR)', '', ['y', 'Episodes and series, keep-N, quotas'], ['pp'], ['em', 'Series recording'], ['y'], ['n']),
      row('Skip adverts in recordings', '', ['p', 'Comskip markers'], ['pp'], ['g', 'Comskip plus a community plugin'], ['p', 'Post-processing script'], ['n']),
    ],
  },
  {
    id: 'music',
    name: 'Music',
    rows: [
      row('Synced lyrics', '', ['y', 'Embedded, LRC files, LRClib, Genius'], ['pp', 'LyricFind'], ['em', 'LRC files'], ['y', 'LRC files, LrcLib plugin'], ['n', 'No music library']),
      row('Mixes and stations', '', ['y', 'Daily, mood, artist and genre'], ['pp', 'Sonic mixes and radio'], ['p', 'Instant Mix'], ['p', 'Instant mix'], ['n']),
      row('AI playlists', '', ['y', 'On your own key or a local model'], ['pp', 'Sonic Sage'], ['n'], ['n'], ['n']),
      row('Gapless playback', '', ['n', 'Crossfade and EQ instead, for now'], ['y', 'In Plexamp'], ['p', 'Depends on the app'], ['p', 'Depends on the app'], ['n']),
    ],
  },
  {
    id: 'home',
    name: 'Household & sign-in',
    rows: [
      row('Profiles with PINs', '', ['y'], ['y', 'Plex Home'], ['y'], ['p', 'Separate users; PINs removed in 10.9'], ['y']),
      row('Parental controls', '', ['y', 'By rating, library and channel'], ['pp', 'Advanced controls; basics are free'], ['y', 'Ratings, tags and access schedules'], ['y'], ['y', 'Kids profiles and rating limits']),
      row('Single sign-on (OIDC)', '', ['y', 'Built in'], ['n'], ['n'], ['g', 'Community plugin, now archived'], ['y', 'First-party plugin']),
      row('LDAP directory', '', ['y', 'Built in'], ['n'], ['em', 'Official plugin'], ['g', 'Official plugin'], ['y', 'First-party plugin']),
      row('Two-factor sign-in', '', ['n'], ['y'], ['n'], ['n'], ['n']),
      row('Sign in on a TV with a code', '', ['y', 'Code or QR'], ['y'], ['y', 'Through Emby Connect'], ['y', 'Quick Connect'], ['y', 'Quick Connect, code or QR']),
      row('Requests to Radarr and Sonarr', '', ['y', 'From the watchlist, with approval'], ['n', 'Needs Overseerr'], ['n', 'Needs a third-party app'], ['n', 'Needs Jellyseerr'], ['p', 'Takes requests, does not send them']),
    ],
  },
  {
    id: 'find',
    name: 'Finding things',
    rows: [
      row('Discover beyond your library', '', ['y', 'Trending, streaming services, showtimes, calendar'], ['y', 'Across streaming services'], ['p', 'Shows what a collection is missing'], ['n'], ['p', 'Release calendar']),
      row('Watchlist', '', ['y', 'Including titles you do not own'], ['y'], ['n'], ['n'], ['y']),
      row('Recommendations from your library', '', ['y', 'For You rows'], ['y'], ['p', 'Mainly for films'], ['y'], ['y', 'Opt-in; needs an AI provider']),
      row('Smart collections and playlists', '', ['y', 'Nested rule groups, 75 templates, seasonal windows'], ['y', 'Rule-based filters'], ['g', 'Rules by plugin; automatic box sets'], ['g', 'Smart playlists by plugin'], ['y']),
      row('AI collections in story order', '', ['y', 'Your key or a local model'], ['n'], ['n'], ['n'], ['n']),
    ],
  },
];

// Columns: Vora, Plex, Emby, Jellyfin, Silo
export const apps: Row[] = [
  row('Web browser', '', ['y'], ['y'], ['y', 'Live TV needs Premiere'], ['y'], ['y']),
  row('Windows and Linux', '', ['y', 'Desktop app that plays almost any file'], ['y'], ['em', 'One-minute preview without it'], ['y'], ['n']),
  row('Mac', '', ['y', 'The iPad app, on M1 or later Macs'], ['y'], ['em', 'Last stable release in 2022'], ['y'], ['b', 'TestFlight']),
  row('iPhone and iPad', '', ['y', 'App Store'], ['y'], ['em', 'Or a $4.99 one-time unlock'], ['y'], ['y']),
  row('Apple TV', '', ['y', 'App Store'], ['y'], ['y'], ['b', 'Swiftfin'], ['y', 'tvOS 26 or later']),
  row('Android phones and tablets', '', ['y', 'Google Play'], ['y'], ['em'], ['y'], ['b', 'Google Play beta']),
  row('Android TV and Google TV', '', ['y', 'Google Play'], ['y'], ['y', 'Free on up to five TV devices'], ['y'], ['b', 'Google Play beta']),
  row('Fire TV', '', ['y', 'Amazon Appstore'], ['y'], ['y', 'Free on up to five TV devices'], ['y'], ['n', 'No store listing']),
  row('Roku', '', ['y', 'Roku Channel Store'], ['y'], ['y'], ['y'], ['b', 'Sideload only']),
  row('Android Auto', '', ['y'], ['y'], ['em'], ['y', 'Since Android 2.7'], ['u']),
  row('CarPlay', '', ['y'], ['y', 'Plexamp'], ['em'], ['u'], ['u']),
  row('Samsung and LG TVs', '', ['n'], ['y'], ['y'], ['y', 'Tizen and webOS'], ['n']),
  row('Xbox and PlayStation', '', ['n'], ['y'], ['em', 'Xbox and PS4'], ['p', 'Xbox only'], ['n']),
];

// Columns: Plex, Emby, Vora
export const paywall: Row[] = [
  row('Your own videos away from home', '', ['pp', 'Or a Remote Watch Pass, $2.99 a month'], ['p', 'Free on web and TVs; phone apps need Premiere'], ['y']),
  row('Hardware-accelerated transcoding', '', ['pp'], ['em'], ['y', 'NVIDIA, Intel and AMD; Rockchip being tested']),
  row('HDR to SDR tone mapping', '', ['pp'], ['em'], ['y', 'On the GPU or the CPU']),
  row('Skip intro and skip credits', '', ['pp', 'For the owner and the viewer'], ['em', 'Intro; credits by plugin'], ['y', 'Plus recaps, previews and post-credits scenes']),
  row('Live TV and recording', '', ['pp', 'Recording; watching is free'], ['em', 'Watching and recording'], ['y', 'Watching, pausing and recording']),
  row('Podcasts', '', ['n', 'Dropped in 2022'], ['em'], ['y']),
  row('Synced lyrics', '', ['pp', 'LyricFind'], ['em', 'LRC files'], ['y', 'From four sources']),
  row('Subtitle search', '', ['pp', 'The server owner needs it'], ['em', 'Searching from the player'], ['y', 'Any profile can search']),
  row('LDAP sign-in', '', ['n'], ['em', 'Official plugin'], ['y', 'Plus single sign-on (OIDC)']),
  row('Backup and restore', '', ['y'], ['em'], ['y', 'Scheduled']),
  row('AI playlists', '', ['pp', 'Sonic Sage'], ['n'], ['y', 'On your own key or a local model']),
  row('Offline downloads', '', ['pp'], ['em'], ['s', 'Phones and tablets']),
];

export const sources = [
  { label: 'Plex — plans and pricing', href: 'https://plex.tv/plans' },
  { label: 'Plex — new lifetime Plex Pass pricing', href: 'https://www.plex.tv/blog/new-lifetime-plex-pass-pricing/', date: '19 May 2026' },
  { label: 'Plex — remote playback of personal media', href: 'https://support.plex.tv/articles/requirements-for-remote-playback-of-personal-media/' },
  { label: 'Plex — Watch Together changes', href: 'https://forums.plex.tv/t/an-important-watch-together-change/906796' },
  { label: 'Emby — Emby Premiere pricing', href: 'https://emby.media/premiere.html' },
  { label: 'Emby — what Premiere unlocks', href: 'https://emby.media/support/articles/Premiere-Feature-Matrix.html' },
  { label: 'Emby — the new transcoding update (beta)', href: 'https://emby.media/community/blogs/entry/626-the-new-emby-transcoding-update-is-here/', date: '1 Dec 2026' },
  { label: 'Jellyfin — 12.0 release notes', href: 'https://jellyfin.org/posts/jellyfin-release-12.0', date: '7 Sept 2026' },
  { label: 'Jellyfin — hardware acceleration', href: 'https://jellyfin.org/docs/general/post-install/transcoding/hardware-acceleration/' },
  { label: 'Jellyfin — SSO plugin (archived)', href: 'https://github.com/9p4/jellyfin-plugin-sso' },
  { label: 'Silo — the 1.0 milestone', href: 'https://siloserver.org/milestone/1.0' },
  { label: 'Silo — non-goals (live TV)', href: 'https://github.com/Silo-Server/silo-server/blob/main/docs/non-goals.md' },
  { label: 'Silo — downloads', href: 'https://siloserver.org/docs/downloads' },
  { label: 'Vora — source code', href: 'https://github.com/axufuris/VoraMediaServer' },
];
