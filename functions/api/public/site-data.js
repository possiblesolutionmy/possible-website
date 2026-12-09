/**
 * GET /api/public/site-data
 * Returns live active products, merchants, partners, and company info for the public website.
 */

import { jsonResponse } from "../_lib/auth.js";
import {
  DEFAULT_COMPANY_INFO,
  ensureDatabase,
  formatPartnerRow,
  formatProductRow,
} from "../_lib/db.js";

export async function onRequestGet({ env }) {
  try {
    if (!env.DB) {
      return jsonResponse({ ok: false, error: "Database not bound" }, 503);
    }

    await ensureDatabase(env.DB);

    const [companyRow, productRows, partnerRows] = await Promise.all([
      env.DB.prepare("SELECT value FROM site_settings WHERE key = 'company_info'").first(),
      env.DB.prepare(
        "SELECT * FROM products WHERE is_active = 1 ORDER BY sort_order ASC, created_at ASC"
      ).all(),
      env.DB.prepare(
        "SELECT * FROM partners WHERE is_active = 1 ORDER BY sort_order ASC, created_at ASC"
      ).all(),
    ]);

    let company = DEFAULT_COMPANY_INFO;
    if (companyRow && companyRow.value) {
      try {
        company = { ...DEFAULT_COMPANY_INFO, ...JSON.parse(companyRow.value) };
      } catch {
        company = DEFAULT_COMPANY_INFO;
      }
    }

    const products = (productRows.results || []).map(formatProductRow);
    const allPartners = (partnerRows.results || []).map(formatPartnerRow);

    return jsonResponse({
      ok: true,
      company,
      products,
      merchants: allPartners.filter((p) => p.type === "merchant"),
      partners: allPartners.filter((p) => p.type === "partner"),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Internal server error" }, 500);
  }
}
