/**
 * POST /api/auth/logout
 * Clears admin session cookie.
 */

import { buildClearSessionCookie, jsonResponse } from "../_lib/auth.js";

export async function onRequestPost({ request }) {
  return jsonResponse(
    { ok: true },
    200,
    { "Set-Cookie": buildClearSessionCookie(request) }
  );
}
