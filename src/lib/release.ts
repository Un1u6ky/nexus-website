export const appRepository = "https://github.com/Un1u6ky/nexus";
export const latestReleasePage = `${appRepository}/releases/latest`;
const releasesApi = "https://api.github.com/repos/Un1u6ky/nexus/releases/latest";

interface Release {
  id: number;
  tag: string;
  url: string;
}

interface ReleasePayload {
  id?: unknown;
  tag_name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  assets?: unknown;
}

const requiredMetadata = ["latest.json", "latest.json.sig", "SHA256SUMS"];
const installers = [/\.dmg$/i, /\.exe$/i, /\.ipa$/i, /\.apk$/i, /\.appimage$/i];

function isUploadedAsset(asset: unknown): asset is { name: string; state: "uploaded" } {
  return typeof asset === "object" && asset !== null &&
    "name" in asset && typeof asset.name === "string" &&
    "state" in asset && asset.state === "uploaded";
}

async function fetchRelease(): Promise<Release | null> {
  try {
    const response = await fetch(releasesApi, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return null;

    const payload: ReleasePayload | null = await response.json();
    if (!payload || payload.draft !== false || payload.prerelease !== false ||
        typeof payload.id !== "number" || !Number.isSafeInteger(payload.id) || payload.id <= 0 ||
        typeof payload.tag_name !== "string" || !/^v?\d+(?:\.\d+){1,2}$/.test(payload.tag_name) ||
        !Array.isArray(payload.assets)) {
      return null;
    }

    const names = payload.assets.filter(isUploadedAsset).map(({ name }) => name);
    if (!requiredMetadata.every((name) => names.includes(name)) ||
        !installers.every((extension) => names.some((name) => extension.test(name)))) {
      return null;
    }

    return {
      id: payload.id,
      tag: payload.tag_name,
      url: `${appRepository}/releases/tag/${encodeURIComponent(payload.tag_name)}`,
    };
  } catch {
    return null;
  }
}

let buildRelease: Promise<Release | null> | undefined;

export function getBuildRelease() {
  return buildRelease ??= fetchRelease();
}
