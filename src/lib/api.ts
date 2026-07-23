/**
 * Server-side client for the Memo API's public-website endpoints.
 * All calls run on the Next server (server components / server actions) —
 * API_URL and the auth cookies never reach the browser.
 */

export const API_URL = process.env.API_URL ?? "http://localhost:3026/v1";

/** Cookie names set by the gate's server actions. */
export const USER_TOKEN_COOKIE = "memo_token";
export const PAGE_TOKEN_COOKIE = "memo_page_token";

export type WebPostMedia = {
  mediaType: "image" | "video";
  url: string;
  thumbnailUrl: string | null;
};

export type WebPost = {
  postId: string;
  caption: string | null;
  createdAt: string;
  likeCount: number;
  commentCount: number;
  /** All of the post's media, sorted. */
  media: WebPostMedia[];
};

export type GrantedPayload = {
  access: "granted";
  page: {
    pageTitle: string | null;
    pageHandle: string;
    bio: string | null;
    coverPhotoUrl: string | null;
    isPublic: boolean;
    postCount: number;
  };
  posts: WebPost[];
};

export type GatedPayload = {
  access: "gated";
  gate: {
    pageTitle: string | null;
    pageHandle: string;
    hasWebPassword: boolean;
  };
};

export type WebPagePayload = GrantedPayload | GatedPayload;

export type ViewerTokens = {
  userToken?: string | undefined;
  pageToken?: string | undefined;
};

/** null = unknown handle (renders the 404 page). */
export const fetchWebPage = async (
  handle: string,
  tokens: ViewerTokens,
): Promise<WebPagePayload | null> => {
  const headers: Record<string, string> = {};
  if (tokens.userToken) headers.Authorization = `Bearer ${tokens.userToken}`;
  if (tokens.pageToken) headers["X-Page-Token"] = tokens.pageToken;

  const res = await fetch(
    `${API_URL}/web/pages/${encodeURIComponent(handle)}`,
    { headers, cache: "no-store" },
  );

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Memo API responded ${res.status}`);
  }

  return (await res.json()) as WebPagePayload;
};
