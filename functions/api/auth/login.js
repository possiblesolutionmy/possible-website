/**
 * POST /api/auth/login
 * Authenticates admin username & password and sets signed HttpOnly cookie.
 */

import {
  buildSessionCookie,
  createSessionToken,
  jsonResponse,
  verifyPassword,
} from "../_lib/auth.js";
import { ensureDatabase, getSessionSecret } from "../_lib/db.js";

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, error: "D1 database binding 'DB' is not configured." }, 503);
  }

  try {
    await ensureDatabase(env.DB);

    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!username || !password) {
      return jsonResponse({ ok: false, error: "Please enter username and password." }, 400);
    }

    const admin = await env.DB.prepare(
      "SELECT id, username, password_hash FROM admin_users WHERE username = ?"
    )
      .bind(username)
      .first();

    if (!admin) {
      return jsonResponse({ ok: false, error: "Invalid username or password." }, 401);
    }

    const valid = await verifyPassword(password, admin.password_hash);
    if (!valid) {
      return jsonResponse({ ok: false, error: "Invalid username or password." }, 401);
    }

    const secret = await getSessionSecret(env);
    const token = await createSessionToken({ id: admin.id, username: admin.username }, secret);

    return jsonResponse(
      { ok: true, user: { username: admin.username } },
      200,
      { "Set-Cookie": buildSessionCookie(token, request) }
    );
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Login failed" }, 500);
  }
}
