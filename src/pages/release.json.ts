import type { APIRoute } from "astro";
import { getBuildRelease } from "../lib/release";

export const GET: APIRoute = async () => {
  const release = await getBuildRelease();
  const complete = release?.current && release.ready;
  return Response.json({
    id: complete ? release.id : null,
    tag: complete ? release.tag : null,
    updated_at: complete ? release.updatedAt : null,
  });
};
