/*
 * The newest release of each repository, read from GitHub when the site is
 * built, so download buttons point straight at the installer. The site is
 * rebuilt every day (deploy.yml), so a new release reaches it within a day.
 * When GitHub cannot be reached the buttons fall back to the release page.
 */

export interface LatestRelease {
  version: string | null;
  page: string;
  asset(pattern: RegExp): { name: string; url: string } | null;
}

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  assets: GitHubAsset[];
}

const cache = new Map<string, Promise<LatestRelease>>();

async function fetchLatest(repo: string): Promise<LatestRelease> {
  const page = `https://github.com/${repo}/releases/latest`;
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'getvora.net-build' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  let release: GitHubRelease | null = null;
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (response.ok) release = (await response.json()) as GitHubRelease;
    else console.warn(`[releases] ${repo}: GitHub answered ${response.status}, linking the release page`);
  } catch (error) {
    console.warn(`[releases] ${repo}: ${String(error)}, linking the release page`);
  }

  const assets = release?.assets ?? [];
  return {
    version: release?.tag_name.replace(/^v/, '') ?? null,
    page,
    asset(pattern) {
      const found = assets.find((a) => pattern.test(a.name));
      return found ? { name: found.name, url: found.browser_download_url } : null;
    },
  };
}

export function latestRelease(repo: string): Promise<LatestRelease> {
  let pending = cache.get(repo);
  if (!pending) {
    pending = fetchLatest(repo);
    cache.set(repo, pending);
  }
  return pending;
}

export const serverRepo = 'axufuris/VoraMediaServer';
export const desktopRepo = 'axufuris/Vora.Desktop';

export const serverInstaller = /^Vora-Server-Setup-[\d.]+\.exe$/;
export const workerInstaller = /^Vora-Worker-Setup-[\d.]+\.exe$/;
export const desktopWindowsInstaller = /^Vora-Setup-[\d.]+\.exe$/;
