/**
 * GET /api/media/<key>
 * Streams uploaded product photos and merchant logos from Cloudflare R2 ('MEDIA' binding).
 */

export async function onRequestGet({ env, params }) {
  if (!env.MEDIA) {
    return new Response("R2 storage binding 'MEDIA' is not configured.", { status: 503 });
  }

  const segments = Array.isArray(params.path) ? params.path : [params.path || ""];
  const key = segments.join("/").replace(/^\/+/, "");

  if (!key || key.includes("..") || key.includes("\\")) {
    return new Response("Invalid media path", { status: 400 });
  }

  const object = await env.MEDIA.get(key);
  if (!object) {
    return new Response("Media not found", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  if (!headers.get("Content-Type")) {
    headers.set("Content-Type", "application/octet-stream");
  }
  headers.set("ETag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");

  return new Response(object.body, { headers });
}
