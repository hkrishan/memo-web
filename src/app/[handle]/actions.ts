"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  API_URL,
  PAGE_TOKEN_COOKIE,
  USER_TOKEN_COOKIE,
  fetchWebPage,
} from "@/lib/api";

const WEEK_SECONDS = 7 * 24 * 60 * 60;

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: WEEK_SECONDS,
} as const;

const pagePath = (handle: string): string => `/@${encodeURIComponent(handle)}`;

const withError = (handle: string, key: string, message: string): string =>
  `${pagePath(handle)}?${key}=${encodeURIComponent(message)}`;

const NOT_FOLLOWER_MESSAGE =
  "Your account doesn't follow this page yet. Request to follow it in the Memo app.";

/**
 * Gate sign-in: verifies credentials against the Memo API, stores the user
 * JWT in an httpOnly cookie and returns to the page. The cookie is kept even
 * when the account doesn't (yet) follow the page, so access starts working
 * the moment a follow request is accepted.
 */
export async function loginAction(
  handle: string,
  formData: FormData,
): Promise<void> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect(withError(handle, "login_error", "Enter your email and password."));
  }

  let accessToken: string | null = null;
  let errorMessage = "Sign-in failed. Please try again.";
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => null);
    if (res.ok && typeof data?.tokens?.accessToken === "string") {
      accessToken = data.tokens.accessToken;
    } else if (typeof data?.error === "string") {
      // Surface the API's own message (e.g. invalid credentials).
      errorMessage = data.error;
    }
  } catch {
    errorMessage = "Couldn't reach Memo. Please try again.";
  }

  if (!accessToken) {
    redirect(withError(handle, "login_error", errorMessage));
  }

  (await cookies()).set(USER_TOKEN_COOKIE, accessToken, cookieOptions);

  // Signed in but still gated? Tell the visitor why, deterministically.
  let stillGated = false;
  try {
    const payload = await fetchWebPage(handle, { userToken: accessToken });
    stillGated = payload?.access === "gated";
  } catch {
    stillGated = false;
  }

  if (stillGated) {
    redirect(withError(handle, "login_error", NOT_FOLLOWER_MESSAGE));
  }

  redirect(pagePath(handle));
}

/**
 * Page-password unlock: exchanges the password for a page-scoped JWT and
 * stores it in an httpOnly cookie.
 */
export async function passwordAction(
  handle: string,
  formData: FormData,
): Promise<void> {
  const password = String(formData.get("password") ?? "");

  if (!password) {
    redirect(withError(handle, "password_error", "Enter the page password."));
  }

  let pageToken: string | null = null;
  let errorMessage = "Something went wrong. Please try again.";
  try {
    const res = await fetch(
      `${API_URL}/web/pages/${encodeURIComponent(handle)}/password-session`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        cache: "no-store",
      },
    );
    const data = await res.json().catch(() => null);
    if (res.ok && typeof data?.pageToken === "string") {
      pageToken = data.pageToken;
    } else if (typeof data?.error === "string") {
      // e.g. "Wrong password"
      errorMessage = data.error;
    }
  } catch {
    errorMessage = "Couldn't reach Memo. Please try again.";
  }

  if (!pageToken) {
    redirect(withError(handle, "password_error", errorMessage));
  }

  (await cookies()).set(PAGE_TOKEN_COOKIE, pageToken, cookieOptions);
  redirect(pagePath(handle));
}
