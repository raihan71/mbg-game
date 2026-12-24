import { imagePaths } from "../configs/asset-paths.js";
import { soundRecipes } from "./sound-recipes.server.js";
import { soundFiles } from "../configs/sound-assets.js";

export async function assetResponse(request, kind, id) {
  if (kind === "sounds" && !id) {
    return Response.json(soundRecipes, {
      headers: { "Cache-Control": "public, max-age=86400" },
    });
  }
  if (kind === "images" && !id)
    return Response.json(imagePaths, {
      headers: { "Cache-Control": "public, max-age=86400" },
    });
  if (kind === "audio" && !id)
    return Response.json(soundFiles, {
      headers: { "Cache-Control": "public, max-age=86400" },
    });

  const path =
    kind === "images" && Object.hasOwn(imagePaths, id)
      ? imagePaths[id]
      : kind === "audio" && Object.hasOwn(soundFiles, id)
        ? `/sounds/${soundFiles[id]}`
        : undefined;
  if (!path) return new Response("Asset not found", { status: 404 });

  // Vercel serves public/ from the CDN. Redirect instead of reading
  // build/client from inside a Function, where that filesystem is not stable.
  return new Response(null, {
    status: 307,
    headers: {
      Location: new URL(path, request.url).toString(),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
