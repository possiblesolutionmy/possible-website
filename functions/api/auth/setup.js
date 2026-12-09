/**
 * POST /api/auth/setup
 * One-time initial admin creation. Locked permanently once any admin exists.
 */

import {
  buildSessionCookie,
  createSessionToken,
  hashPassword,
  jsonResponse,
} from "../_lib/auth.js";
import { ensureDatabase, getSessionSecret } from "../_lib/db.js";

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return jsonResponse({ ok: false, error: "D1 database binding 'DB' is not configured." }, 503);
  }

  try {
    await ensureDatabase(env.DB);

    const countRow = await env.DB.prepare("SELECT COUNT(*) as total FROM admin_users").first();
    if (Number(countRow?.total || 0) > 0) {
      return jsonResponse({ ok: false, error: "Admin account is already initialized." }, 403);
    }

    const body = await request.json();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!username || username.length < 3 || !/^[a-z0-9._-]+$/.test(username)) {
      return jsonResponse(
        { ok: false, error: "Username must be at least 3 characters (letters, numbers, ., _, -)." },
        400
      );
    }

    if (password.length < 6) {
      return jsonResponse({ ok: false, error: "Password must be at least 6 characters." }, 400);
    }

    const passwordHash = await hashPassword(password);
    await env.DB.prepare("INSERT INTO admin_users (username, password_hash) VALUES (?, ?)")
      .bind(username, passwordHash)
      .run();

    const secret = await getSessionSecret(env);
    const token = await createSessionToken({ username }, secret);

    return jsonResponse(
      { ok: true, user: { username } },
      200,
      { "Set-Cookie": buildSessionCookie(token, request) }
    );
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || "Setup failed" }, 500);
  }
}
