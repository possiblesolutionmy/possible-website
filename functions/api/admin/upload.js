/**
 * Admin Media Upload API (Cloudflare R2)
 * POST /api/admin/upload (multipart/form-data: file, folder)
 * Uploads product photos or merchant logos into Cloudflare R2 ('MEDIA' binding)
 * and returns a clean relative URL served via /api/media/<key>.
 */

import { jsonResponse } from "../_lib/auth.js";
import { requireAdmin } from "../_lib/db.js";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

export async function onRequestPost({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  if (!env.MEDIA) {
    return jsonResponse(
      {
        ok: false,
        error: "Cloudflare R2 binding 'MEDIA' is not configured yet. Please bind your R2 bucket as 'MEDIA' in Cloudflare Pages Settings.",
      },
      503
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads").toLowerCase();
    const folder = ["products", "partners", "uploads"].includes(rawFolder) ? rawFolder : "uploads";

    if (!file || typeof file === "string") {
      return jsonResponse({ ok: false, error: "No image file provided." }, 400);
    }

    if (file.size > MAX_FILE_SIZE) {
      return jsonResponse({ ok: false, error: "File too large. Maximum size is 5 MB." }, 400);
    }

    const ext = ALLOWED_MIME[file.type];
    if (!ext) {
      return jsonResponse(
        { ok: false, error: "Unsupported image format. Please upload PNG, JPG, WebP, GIF, or SVG." },
        400
      );
    }

    const baseName = String(file.name || "image")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "image";

    const randomPart = Math.random().toString(36).slice(2, 8);
    const key = `${folder}/${Date.now()}-${randomPart}-${baseName}.${ext}`;

    const arrayBuffer = await file.arrayBuffer();
    await env.MEDIA.put(key, arrayBuffer, {
      httpMetadata: {
        contentType: file.type,
        cacheControl: "public, max-age=31536000, immutable",
      },
    });

    return jsonResponse({
      ok: true,
      key,
      url: `/api/media/${key}`,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Image upload failed" }, 500);
  }
}
