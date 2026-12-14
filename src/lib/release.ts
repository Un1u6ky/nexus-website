import snapshot from "../data/release-snapshot.json" with { type: "json" };

export const appRepository = "https://github.com/Un1u6ky/nexus";
export const releasesPage = `${appRepository}/releases`;
export const latestReleasePage = `${releasesPage}/latest`;
const releasesApi =
  "https://api.github.com/repos/Un1u6ky/nexus/releases/latest";

export const platformIds = [
  "macos",
  "windows",
  "linux",
  "android",
  "ios",
] as const;
export type PlatformId = (typeof platformIds)[number];

const installerPatterns = [
  ["macos", "DMG", /\.dmg$/i],
  ["macos", "PKG", /\.pkg$/i],
  ["windows", "Setup EXE", /-setup\.exe$/i],
  ["windows", "Portable EXE", /-portable\.exe$/i],
  ["windows", "EXE", /\.exe$/i],
  ["linux", "AppImage", /\.appimage$/i],
  ["linux", "DEB", /\.deb$/i],
  ["linux", "RPM", /\.rpm$/i],
  ["linux", "Arch", /\.pkg\.tar\.(?:zst|xz)$/i],
  ["android", "APK", /\.apk$/i],
  ["ios", "IPA", /\.ipa$/i],
] as const;

export interface Installer {
  name: string;
  size: number;
  url: string;
  sha256?: string;
  platform: PlatformId;
  format: string;
  arch: string;
}

export interface Release {
  id: number;
  tag: string;
  url: string;
  date: string;
  updatedAt: string;
  notes: string;
  installers: Installer[];
  checksums?: string;
  sidestore?: string;
  current: boolean;
  ready: boolean;
}

function assetArchitecture(
  platform: PlatformId,
  name: string,
  version: string,
): string {
  if (/(?:^|[_.-])universal(?:[_.-]|$)/i.test(name)) return "Universal";
  if (/(?:^|[_.-])(?:x86_64|amd64|x64|intel)(?:[_.-]|$)/i.test(name))
    return "x64";
  if (/(?:^|[_.-])(?:aarch64|arm64|arm64-v8a)(?:[_.-]|$)/i.test(name))
    return "ARM64";
  if (/(?:^|[_.-])(?:x86|i[3-6]86)(?:[_.-]|$)/i.test(name)) return "x86";
  const [major, minor] = version.split(".").map(Number);
  // Standard release filenames omit the architecture when there is one build.
  if (
    platform === "macos" &&
    /^nexus-\d+(?:\.\d+){1,2}\.(?:dmg|pkg)$/i.test(name)
  ) {
    if (major > 1 || (major === 1 && minor >= 3)) return "Universal";
    if (version === "1.2") return "Apple silicon";
  }
  if (
    platform === "windows" &&
    /^nexus-\d+(?:\.\d+){1,2}-(?:setup|portable)\.exe$/i.test(name)
  )
    return "x64";
  if (
    platform === "android" &&
    /^nexus(?:-\d+(?:\.\d+){1,2})?\.apk$/i.test(name)
  )
    return "arm64-v8a, x86_64";
  if (platform === "ios") return "ARM64";
  return "";
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseRelease(
  payload: unknown,
  current: boolean,
): Release | null {
  if (
    !record(payload) ||
    payload.draft !== false ||
    payload.prerelease !== false ||
    typeof payload.id !== "number" ||
    !Number.isSafeInteger(payload.id) ||
    payload.id <= 0 ||
    typeof payload.tag_name !== "string" ||
    !/^v?\d+(?:\.\d+){1,2}$/.test(payload.tag_name) ||
    typeof payload.published_at !== "string" ||
    !Number.isFinite(Date.parse(payload.published_at)) ||
    !Array.isArray(payload.assets)
  )
    return null;

  const tag = payload.tag_name;
  const version = tag.replace(/^v/, "");
  const url = `${releasesPage}/tag/${tag}`;
  const installers: Installer[] = [];
  let checksums: string | undefined;
  let sidestore: string | undefined;
  const seen = new Set<string>();
  for (const asset of payload.assets) {
    if (
      !record(asset) ||
      asset.state !== "uploaded" ||
      typeof asset.name !== "string" ||
      !/^[a-z0-9._-]+$/i.test(asset.name) ||
      seen.has(asset.name) ||
      typeof asset.size !== "number" ||
      !Number.isSafeInteger(asset.size) ||
      asset.size <= 0
    )
      continue;
    const link = `${releasesPage}/download/${tag}/${asset.name}`;
    if (asset.browser_download_url !== link) continue;
    seen.add(asset.name);
    if (asset.name === "SHA256SUMS") checksums = link;
    if (asset.name === "sidestore.json") sidestore = link;
    const kind =
      /^nexus(?:[-_]|\.apk$)/i.test(asset.name) &&
      installerPatterns.find(([, , pattern]) =>
        pattern.test(asset.name as string),
      );
    if (!kind) continue;
    const [platform, format] = kind;
    const sha256 =
      typeof asset.digest === "string" &&
      /^sha256:[a-f0-9]{64}$/i.test(asset.digest)
        ? asset.digest.slice(7).toLowerCase()
        : undefined;
    installers.push({
      name: asset.name,
      size: asset.size,
      url: link,
      platform,
      format,
      sha256,
      arch: assetArchitecture(platform, asset.name, version),
    });
  }
  if (installers.length === 0) return null;
  return {
    id: payload.id,
    tag,
    url,
    date: payload.published_at,
    updatedAt:
      typeof payload.updated_at === "string" &&
      Number.isFinite(Date.parse(payload.updated_at))
        ? payload.updated_at
        : payload.published_at,
    installers,
    checksums,
    sidestore,
    current,
    ready:
      ["latest.json", "latest.json.sig", "SHA256SUMS"].every((name) =>
        seen.has(name),
      ) &&
      platformIds.every((platform) =>
        installers.some((item) => item.platform === platform),
      ),
    notes:
      typeof payload.body === "string" ? payload.body.slice(0, 60_000) : "",
  };
}

export function catalogSnapshot(release: Release) {
  const assets = release.installers.map((item) => ({
    name: item.name,
    state: "uploaded",
    size: item.size,
    browser_download_url: item.url,
    ...(item.sha256 && { digest: `sha256:${item.sha256}` }),
  }));
  if (release.checksums)
    assets.push({
      name: "SHA256SUMS",
      state: "uploaded",
      size: 1,
      browser_download_url: release.checksums,
    });
  if (release.sidestore)
    assets.push({
      name: "sidestore.json",
      state: "uploaded",
      size: 1,
      browser_download_url: release.sidestore,
    });
  return {
    id: release.id,
    tag_name: release.tag,
    draft: false,
    prerelease: false,
    published_at: release.date,
    updated_at: release.updatedAt,
    body: release.notes,
    assets,
  };
}

async function fillChecksums(release: Release, request: typeof fetch) {
  if (!release.checksums || release.installers.every((file) => file.sha256))
    return;
  try {
    const response = await request(release.checksums, {
      signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) return;
    const known = new Map(
      [
        ...(await response.text())
          .slice(0, 128_000)
          .matchAll(/^([a-f0-9]{64})[ 	]+\*?([a-z0-9._-]+)\r?$/gim),
      ].map(([, hash, name]) => [name, hash.toLowerCase()]),
    );
    for (const file of release.installers) file.sha256 ??= known.get(file.name);
  } catch {
    // The full checksums file remains linked even if it cannot be fetched at build time.
  }
}

export async function fetchRelease(
  request = fetch,
  site = process.env.SITE_URL ?? import.meta.env?.SITE_URL,
): Promise<Release | null> {
  try {
    const response = await request(releasesApi, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(8_000),
    });
    if (response.ok) {
      const current = parseRelease(await response.json(), true);
      if (current) {
        await fillChecksums(current, request);
        return current;
      }
    }
  } catch {
    // Use the previous successful build's validated catalog if GitHub is unavailable.
  }
  if (site) {
    try {
      const endpoint = new URL("/release-catalog.json", site);
      if (endpoint.protocol === "https:") {
        const previous = await request(endpoint, {
          signal: AbortSignal.timeout(4_000),
          redirect: "error",
        });
        if (previous.ok) {
          const saved = parseRelease(await previous.json(), false);
          if (saved) return saved;
        }
      }
    } catch {
      // The bundled baseline also supports a fresh or offline deployment.
    }
  }
  return parseRelease(snapshot, false);
}

let buildRelease: Promise<Release | null> | undefined;
export function getBuildRelease() {
  return (buildRelease ??= fetchRelease());
}
