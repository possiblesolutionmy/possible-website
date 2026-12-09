/**
 * GET /api/auth/status
 * Reports binding health, whether an admin account has been initialized, and current session state.
 */

import { getAuthenticatedUser, jsonResponse } from "../_lib/auth.js";
import { ensureDatabase, getSessionSecret } from "../_lib/db.js";

export async function onRequestGet({ request, env }) {
  const hasDb = Boolean(env.DB);
  const hasMedia = Boolean(env.MEDIA);

  if (!hasDb) {
    return jsonResponse({
      ok: true,
      initialized: false,
      authenticated: false,
      user: null,
      bindings: { db: false, media: hasMedia },
    });
  }

  try {
    await ensureDatabase(env.DB);
    const countRow = await env.DB.prepare("SELECT COUNT(*) as total FROM admin_users").first();
    const initialized = Number(countRow?.total || 0) > 0;

    let user = null;
    if (initialized) {
      const secret = await getSessionSecret(env);
      const session = await getAuthenticatedUser(request, env, secret);
      if (session && session.username) {
        user = { username: session.username };
      }
    }

    return jsonResponse({
      ok: true,
      initialized,
      authenticated: Boolean(user),
      user,
      bindings: { db: true, media: hasMedia },
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err.message || "Failed to check auth status",
        bindings: { db: hasDb, media: hasMedia },
      },
      500
    );
  }
}
