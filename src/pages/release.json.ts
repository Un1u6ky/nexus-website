import type { APIRoute } from "astro";
import { getBuildRelease } from "../lib/release";

export const GET: APIRoute = async () => {
  const release = await getBuildRelease();
  return Response.json({ id: release?.id ?? null, tag: release?.tag ?? null });
};
