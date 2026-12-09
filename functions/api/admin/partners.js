/**
 * Admin Partners & Merchant Clients API
 * GET    /api/admin/partners          - List all merchants & POS partners
 * POST   /api/admin/partners          - Create or update a merchant/partner
 * DELETE /api/admin/partners?id=<id>  - Delete a merchant/partner
 */

import { jsonResponse } from "../_lib/auth.js";
import { formatPartnerRow, requireAdmin } from "../_lib/db.js";

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

export async function onRequestGet({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const res = await env.DB.prepare(
      "SELECT * FROM partners ORDER BY type ASC, sort_order ASC, created_at ASC"
    ).all();
    return jsonResponse({
      ok: true,
      partners: (res.results || []).map(formatPartnerRow),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to load partners" }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const type = body.type === "partner" ? "partner" : "merchant";
    const nameEn = String(body.name_en || "").trim();
    const logoUrl = String(body.logo_url || "").trim();

    if (!nameEn) {
      return jsonResponse({ ok: false, error: "Merchant / Partner Name (EN) is required." }, 400);
    }
    if (!logoUrl) {
      return jsonResponse({ ok: false, error: "Please upload or provide a logo image." }, 400);
    }

    let id = String(body.id || "").trim();
    if (!id) {
      const prefix = type === "merchant" ? "client" : "partner";
      const slug = slugify(nameEn) || Date.now().toString();
      id = `${prefix}-${slug}`;
      const exists = await env.DB.prepare("SELECT id FROM partners WHERE id = ?").bind(id).first();
      if (exists) {
        id = `${id}-${Date.now().toString().slice(-4)}`;
      }
    }

    const allowedAccents = ["emerald", "blue", "sky", "purple"];
    const accentColor = allowedAccents.includes(body.accent_color)
      ? body.accent_color
      : type === "merchant"
      ? "emerald"
      : "blue";

    await env.DB.prepare(
      `INSERT INTO partners (
        id, type, is_active, sort_order, logo_url, accent_color,
        name_en, name_zh, name_ms, subtitle_en, subtitle_zh, subtitle_ms,
        badge_en, badge_zh, badge_ms, location_en, location_zh, location_ms, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(id) DO UPDATE SET
        type = excluded.type,
        is_active = excluded.is_active,
        sort_order = excluded.sort_order,
        logo_url = excluded.logo_url,
        accent_color = excluded.accent_color,
        name_en = excluded.name_en,
        name_zh = excluded.name_zh,
        name_ms = excluded.name_ms,
        subtitle_en = excluded.subtitle_en,
        subtitle_zh = excluded.subtitle_zh,
        subtitle_ms = excluded.subtitle_ms,
        badge_en = excluded.badge_en,
        badge_zh = excluded.badge_zh,
        badge_ms = excluded.badge_ms,
        location_en = excluded.location_en,
        location_zh = excluded.location_zh,
        location_ms = excluded.location_ms,
        updated_at = CURRENT_TIMESTAMP`
    )
      .bind(
        id,
        type,
        body.is_active === false ? 0 : 1,
        Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 100,
        logoUrl,
        accentColor,
        nameEn,
        String(body.name_zh || "").trim(),
        String(body.name_ms || "").trim(),
        String(body.subtitle_en || "").trim(),
        String(body.subtitle_zh || "").trim(),
        String(body.subtitle_ms || "").trim(),
        String(body.badge_en || "").trim(),
        String(body.badge_zh || "").trim(),
        String(body.badge_ms || "").trim(),
        String(body.location_en || "").trim(),
        String(body.location_zh || "").trim(),
        String(body.location_ms || "").trim()
      )
      .run();

    const saved = await env.DB.prepare("SELECT * FROM partners WHERE id = ?").bind(id).first();
    return jsonResponse({ ok: true, partner: formatPartnerRow(saved) });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to save partner" }, 500);
  }
}

export async function onRequestDelete({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const url = new URL(request.url);
    const id = String(url.searchParams.get("id") || "").trim();
    if (!id) {
      return jsonResponse({ ok: false, error: "Partner id is required." }, 400);
    }

    await env.DB.prepare("DELETE FROM partners WHERE id = ?").bind(id).run();
    return jsonResponse({ ok: true, deletedId: id });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to delete partner" }, 500);
  }
}
