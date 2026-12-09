/**
 * Admin Company Contact Info API
 * GET  /api/admin/company - Fetch current company contact settings
 * POST /api/admin/company - Update company contact settings
 */

import { jsonResponse } from "../_lib/auth.js";
import { DEFAULT_COMPANY_INFO, requireAdmin } from "../_lib/db.js";

function normalizeTel(val) {
  const cleaned = String(val || "").replace(/[^\d+]/g, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("0")) return `+6${cleaned}`;
  return `+${cleaned}`;
}

function normalizeWhatsapp(val) {
  const digits = String(val || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `6${digits}`;
  return digits;
}

export async function onRequestGet({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const row = await env.DB.prepare(
      "SELECT value FROM site_settings WHERE key = 'company_info'"
    ).first();

    let company = DEFAULT_COMPANY_INFO;
    if (row && row.value) {
      try {
        company = { ...DEFAULT_COMPANY_INFO, ...JSON.parse(row.value) };
      } catch {
        company = DEFAULT_COMPANY_INFO;
      }
    }

    return jsonResponse({ ok: true, company });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to load company settings" }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();

    const phone1Display = String(body.phone1Display || "").trim();
    const phone2Display = String(body.phone2Display || "").trim();
    const waDigits = normalizeWhatsapp(body.whatsappNumber || body.whatsappDisplay);

    const updated = {
      companyName: String(body.companyName || DEFAULT_COMPANY_INFO.companyName).trim(),
      companyLegalName: String(body.companyLegalName || DEFAULT_COMPANY_INFO.companyLegalName).trim(),
      ssmNo: String(body.ssmNo || DEFAULT_COMPANY_INFO.ssmNo).trim(),
      phone1Display: phone1Display || DEFAULT_COMPANY_INFO.phone1Display,
      phone1Tel: normalizeTel(body.phone1Tel || phone1Display || DEFAULT_COMPANY_INFO.phone1Tel),
      phone2Display,
      phone2Tel: phone2Display ? normalizeTel(body.phone2Tel || phone2Display) : "",
      whatsappNumber: waDigits || DEFAULT_COMPANY_INFO.whatsappNumber,
      whatsappDisplay: String(body.whatsappDisplay || (waDigits ? `+${waDigits}` : DEFAULT_COMPANY_INFO.whatsappDisplay)).trim(),
      email: String(body.email || DEFAULT_COMPANY_INFO.email).trim(),
      shortLocation: String(body.shortLocation || DEFAULT_COMPANY_INFO.shortLocation).trim(),
      shortLocationMobile: String(body.shortLocationMobile || DEFAULT_COMPANY_INFO.shortLocationMobile).trim(),
      address: String(body.address || DEFAULT_COMPANY_INFO.address).trim(),
      googleMapsUrl: String(body.googleMapsUrl || DEFAULT_COMPANY_INFO.googleMapsUrl).trim(),
    };

    await env.DB.prepare(
      "INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES ('company_info', ?, CURRENT_TIMESTAMP)"
    )
      .bind(JSON.stringify(updated))
      .run();

    return jsonResponse({ ok: true, company: updated });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to save company settings" }, 500);
  }
}
