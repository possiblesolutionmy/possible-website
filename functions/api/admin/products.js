/**
 * Admin Products API
 * GET    /api/admin/products          - List all products (active + hidden)
 * POST   /api/admin/products          - Create or update a product
 * DELETE /api/admin/products?id=<id>  - Delete a product
 */

import { jsonResponse } from "../_lib/auth.js";
import { formatProductRow, requireAdmin } from "../_lib/db.js";

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function onRequestGet({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const res = await env.DB.prepare(
      "SELECT * FROM products ORDER BY sort_order ASC, created_at ASC"
    ).all();
    return jsonResponse({
      ok: true,
      products: (res.results || []).map(formatProductRow),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to load products" }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const model = String(body.model || "").trim();
    const nameEn = String(body.name_en || "").trim();
    const category = String(body.category || "pos-systems").trim();

    if (!model || !nameEn) {
      return jsonResponse({ ok: false, error: "Model and English Product Name are required." }, 400);
    }

    const allowedCategories = ["pos-systems", "printers", "drawers", "scanners"];
    if (!allowedCategories.includes(category)) {
      return jsonResponse({ ok: false, error: "Invalid category." }, 400);
    }

    let id = String(body.id || "").trim();
    if (!id) {
      id = slugify(`${model}-${nameEn}`) || `product-${Date.now()}`;
      const exists = await env.DB.prepare("SELECT id FROM products WHERE id = ?").bind(id).first();
      if (exists) {
        id = `${id}-${Date.now().toString().slice(-4)}`;
      }
    }

    const images = Array.isArray(body.images)
      ? body.images.map((u) => String(u || "").trim()).filter(Boolean)
      : [];

    const specs = Array.isArray(body.specs)
      ? body.specs
          .map((row) => ({
            key_en: String(row.key_en || "").trim(),
            key_zh: String(row.key_zh || "").trim(),
            key_ms: String(row.key_ms || "").trim(),
            val_en: String(row.val_en || "").trim(),
            val_zh: String(row.val_zh || "").trim(),
            val_ms: String(row.val_ms || "").trim(),
          }))
          .filter((row) => row.key_en || row.val_en)
      : [];

    await env.DB.prepare(
      `INSERT INTO products (
        id, model, brand, category, featured, is_active, sort_order, badge_color,
        name_en, name_zh, name_ms, badge_en, badge_zh, badge_ms,
        desc_en, desc_zh, desc_ms, images_json, specs_json, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(id) DO UPDATE SET
        model = excluded.model,
        brand = excluded.brand,
        category = excluded.category,
        featured = excluded.featured,
        is_active = excluded.is_active,
        sort_order = excluded.sort_order,
        badge_color = excluded.badge_color,
        name_en = excluded.name_en,
        name_zh = excluded.name_zh,
        name_ms = excluded.name_ms,
        badge_en = excluded.badge_en,
        badge_zh = excluded.badge_zh,
        badge_ms = excluded.badge_ms,
        desc_en = excluded.desc_en,
        desc_zh = excluded.desc_zh,
        desc_ms = excluded.desc_ms,
        images_json = excluded.images_json,
        specs_json = excluded.specs_json,
        updated_at = CURRENT_TIMESTAMP`
    )
      .bind(
        id,
        model,
        String(body.brand || "POSsible").trim() || "POSsible",
        category,
        body.featured ? 1 : 0,
        body.is_active === false ? 0 : 1,
        Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 100,
        String(body.badge_color || "bg-emerald-600").trim(),
        nameEn,
        String(body.name_zh || "").trim(),
        String(body.name_ms || "").trim(),
        String(body.badge_en || "").trim(),
        String(body.badge_zh || "").trim(),
        String(body.badge_ms || "").trim(),
        String(body.desc_en || "").trim(),
        String(body.desc_zh || "").trim(),
        String(body.desc_ms || "").trim(),
        JSON.stringify(images),
        JSON.stringify(specs)
      )
      .run();

    const saved = await env.DB.prepare("SELECT * FROM products WHERE id = ?").bind(id).first();
    return jsonResponse({ ok: true, product: formatProductRow(saved) });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to save product" }, 500);
  }
}

export async function onRequestDelete({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const url = new URL(request.url);
    const id = String(url.searchParams.get("id") || "").trim();
    if (!id) {
      return jsonResponse({ ok: false, error: "Product id is required." }, 400);
    }

    await env.DB.prepare("DELETE FROM products WHERE id = ?").bind(id).run();
    return jsonResponse({ ok: true, deletedId: id });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to delete product" }, 500);
  }
}
