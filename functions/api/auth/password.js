/**
 * POST /api/auth/password
 * Changes password for the currently logged-in admin user.
 */

import { hashPassword, jsonResponse, verifyPassword } from "../_lib/auth.js";
import { requireAdmin } from "../_lib/db.js";

export async function onRequestPost({ request, env }) {
  const auth = await requireAdmin(request, env);
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (!currentPassword || newPassword.length < 6) {
      return jsonResponse(
        { ok: false, error: "Current password is required and new password must be at least 6 characters." },
        400
      );
    }

    const admin = await env.DB.prepare(
      "SELECT id, username, password_hash FROM admin_users WHERE username = ?"
    )
      .bind(auth.user.username)
      .first();

    if (!admin) {
      return jsonResponse({ ok: false, error: "Account not found." }, 404);
    }

    const valid = await verifyPassword(currentPassword, admin.password_hash);
    if (!valid) {
      return jsonResponse({ ok: false, error: "Current password is incorrect." }, 400);
    }

    const newHash = await hashPassword(newPassword);
    await env.DB.prepare(
      "UPDATE admin_users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
    )
      .bind(newHash, admin.id)
      .run();

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Failed to update password" }, 500);
  }
}
