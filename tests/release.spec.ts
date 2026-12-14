import { expect, test } from "@playwright/test";
import snapshot from "../src/data/release-snapshot.json" with { type: "json" };
import {
  catalogSnapshot,
  fetchRelease,
  parseRelease,
} from "../src/lib/release";
import { renderNotes } from "../src/lib/notes";

test.beforeEach(({}, info) => {
  test.skip(
    info.project.name !== "Chromium",
    "Pure release data tests run once.",
  );
});

test("selects only uploaded installers on verified GitHub release URLs", () => {
  expect(parseRelease({ ...snapshot, draft: true }, true)).toBeNull();
  expect(parseRelease({ ...snapshot, prerelease: true }, true)).toBeNull();
  expect(parseRelease({ ...snapshot, assets: [] }, true)).toBeNull();
  const parsed = parseRelease(
    {
      ...snapshot,
      assets: snapshot.assets.map((asset) =>
        asset.name.endsWith(".ipa")
          ? { ...asset, browser_download_url: "https://example.net/fake.ipa" }
          : asset,
      ),
    },
    true,
  );
  expect(parsed?.installers.some((file) => file.platform === "ios")).toBe(
    false,
  );
  expect(parsed?.ready).toBe(false);
});

test("keeps a catalog for missing assets and fills a missing digest", async () => {
  const partial = {
    ...snapshot,
    assets: snapshot.assets
      .filter(
        (asset) => asset.name.endsWith(".apk") || asset.name === "SHA256SUMS",
      )
      .map((asset) => ({ ...asset, digest: undefined })),
  };
  const expected = "a".repeat(64);
  const name = partial.assets.find((item) => item.name.endsWith(".apk"))!.name;
  const request: typeof fetch = async (input) =>
    String(input).endsWith("SHA256SUMS")
      ? new Response(`${expected}  ${name}\n`)
      : Response.json(partial);
  const result = await fetchRelease(request, "");
  expect(result?.current).toBe(true);
  expect(result?.ready).toBe(false);
  expect(result?.installers).toHaveLength(1);
  expect(result?.installers[0].sha256).toBe(expected);
});

test("uses a previous catalog on rate limit, then bundled snapshot if unavailable", async () => {
  const previous = await fetchRelease(
    async (input) =>
      String(input).endsWith("/release-catalog.json")
        ? Response.json({ ...snapshot, id: 12345 })
        : new Response("", { status: 429 }),
    "https://test.pages.dev",
  );
  expect(previous?.current).toBe(false);
  expect(previous?.id).toBe(12345);
  const baseline = await fetchRelease(async () => {
    throw new Error("offline");
  }, "https://test.pages.dev");
  expect(baseline?.current).toBe(false);
  expect(baseline?.id).toBe(snapshot.id);
  expect(
    baseline?.installers.find((item) => item.name === "Nexus-1.2.apk")?.arch,
  ).toBe("arm64-v8a, x86_64");
});

for (const apk of ["Nexus-1.3.apk", "Nexus.apk"]) {
  test(`recognizes the Nexus 1.3 installers with ${apk}`, () => {
    const tag = "v1.3";
    const expected = {
      "Nexus-1.3.dmg": "Universal",
      "Nexus-1.3.pkg": "Universal",
      "Nexus-1.3.0-Setup.exe": "x64",
      "Nexus-1.3.0-Portable.exe": "x64",
      "Nexus-1.3-x86_64.AppImage": "x64",
      "nexus_1.3.0-1_amd64.deb": "x64",
      "nexus-1.3.0-1.x86_64.rpm": "x64",
      "nexus-1.3.0-1-x86_64.pkg.tar.zst": "x64",
      [apk]: "arm64-v8a, x86_64",
      "Nexus-1.3.ipa": "ARM64",
    };
    const payload = {
      ...snapshot,
      tag_name: tag,
      assets: [
        ...Object.keys(expected),
        "latest.json",
        "latest.json.sig",
        "sidestore.json",
        "SHA256SUMS",
        "Other.apk",
      ].map((name) => ({
        name,
        state: "uploaded",
        size: 1,
        browser_download_url: `https://github.com/Un1u6ky/nexus/releases/download/${tag}/${name}`,
      })),
    };

    const parsed = parseRelease(payload, true);
    expect(parsed?.ready).toBe(true);
    expect(parsed?.sidestore).toBe(
      `https://github.com/Un1u6ky/nexus/releases/download/${tag}/sidestore.json`,
    );
    expect(
      Object.fromEntries(
        parsed?.installers.map(({ name, arch }) => [name, arch]) ?? [],
      ),
    ).toEqual(expected);
  });
}

test("keeps sidestore.json and the release update time in the catalog", () => {
  const tag = "v1.3";
  const payload = {
    ...snapshot,
    tag_name: tag,
    updated_at: "2026-12-14T12:59:26Z",
    assets: [
      ...snapshot.assets.map((asset) => ({
        ...asset,
        name: asset.name.replace("1.2.0", "1.3.0").replace("1.2", "1.3"),
        browser_download_url: `https://github.com/Un1u6ky/nexus/releases/download/${tag}/${asset.name.replace("1.2.0", "1.3.0").replace("1.2", "1.3")}`,
      })),
      {
        name: "sidestore.json",
        state: "uploaded",
        size: 7905,
        browser_download_url: `https://github.com/Un1u6ky/nexus/releases/download/${tag}/sidestore.json`,
      },
    ],
  };
  const parsed = parseRelease(payload, true)!;
  expect(parsed.updatedAt).toBe("2026-12-14T12:59:26Z");
  expect(parsed.sidestore).toContain("/sidestore.json");
  const roundTripped = parseRelease(catalogSnapshot(parsed), false)!;
  expect(roundTripped.sidestore).toBe(parsed.sidestore);
  expect(roundTripped.updatedAt).toBe(parsed.updatedAt);
  const snapshotParsed = parseRelease(snapshot, false)!;
  expect(snapshotParsed.sidestore).toBeUndefined();
  expect(snapshotParsed.updatedAt).toBe(snapshot.published_at);
});

test("renders localized notes safely", () => {
  expect(renderNotes(snapshot.body, "en")).toContain("trackpad");
  expect(renderNotes(snapshot.body, "ru")).toContain("сопряжения");
  expect(renderNotes(snapshot.body, "en")).not.toContain("сопряжения");
  const cleaned = renderNotes(
    "<script>alert(1)</script> [test](javascript:alert%281%29) ![tracker](https://example.test)",
    "en",
  );
  expect(cleaned).not.toContain("<script>");
  expect(cleaned).not.toContain('href="javascript:');
  expect(cleaned).not.toContain("<img");
});

test("uses a newly complete stable release in place of the previous catalog", async () => {
  const tag = "v9.9.9";
  const body =
    "## Русский\n\nНовый тестовый релиз.\n\n## English\n\nNew fixture release.";
  const previous = parseRelease(snapshot, false)!;
  const releases = {
    ...snapshot,
    id: snapshot.id + 1,
    tag_name: tag,
    body,
    assets: snapshot.assets.map((asset) => {
      const name = asset.name.replace("1.2.0", "9.9.9").replace("1.2", "9.9.9");
      return {
        ...asset,
        name,
        browser_download_url: `https://github.com/Un1u6ky/nexus/releases/download/${tag}/${name}`,
      };
    }),
  };
  for (const name of ["latest.json", "latest.json.sig"]) {
    if (!releases.assets.some((asset) => asset.name === name)) {
      releases.assets.push({
        name,
        state: "uploaded",
        size: 1,
        digest: "",
        browser_download_url: `https://github.com/Un1u6ky/nexus/releases/download/${tag}/${name}`,
      });
    }
  }
  const next = await fetchRelease(async () => Response.json(releases), "");
  expect(next?.id).not.toBe(previous.id);
  expect(next?.tag).toBe(tag);
  expect(next?.ready).toBe(true);
  expect(next?.current).toBe(true);
  expect(next?.installers).toHaveLength(previous.installers.length);
  expect(
    next?.installers.every(({ url }) => url.includes(`/download/${tag}/`)),
  ).toBe(true);
  expect(renderNotes(next!.notes, "ru")).toContain("Новый тестовый релиз");
});
