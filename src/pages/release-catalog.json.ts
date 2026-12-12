import type { APIRoute } from "astro";
import { catalogSnapshot, getBuildRelease } from "../lib/release";

export const GET: APIRoute = async () => {
  const release = await getBuildRelease();
  return Response.json(release ? catalogSnapshot(release) : null);
};
