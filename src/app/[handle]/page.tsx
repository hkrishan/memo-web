import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import {
  PAGE_TOKEN_COOKIE,
  USER_TOKEN_COOKIE,
  fetchWebPage,
  type GatedPayload,
  type GrantedPayload,
} from "@/lib/api";
import { LockIcon } from "@/components/icons";
import PostGrid from "@/components/PostGrid";
import { loginAction, passwordAction } from "./actions";

type Params = Promise<{ handle: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/**
 * The public album page lives at "/@handle". Next reserves literal "@" folders
 * for parallel routes, so this is a dynamic [handle] segment that receives
 * "@handle" (URL-encoded) and enforces the leading "@" itself.
 */
const resolveHandle = async (params: Params): Promise<string | null> => {
  const { handle: raw } = await params;
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (!decoded.startsWith("@")) return null;
  const handle = decoded.slice(1);
  return handle.length > 0 ? handle : null;
};

/** Deduped per request: generateMetadata and the page share one API call. */
const loadPage = cache(async (handle: string) => {
  const store = await cookies();
  return fetchWebPage(handle, {
    userToken: store.get(USER_TOKEN_COOKIE)?.value,
    pageToken: store.get(PAGE_TOKEN_COOKIE)?.value,
  });
});

const firstParam = (value: string | string[] | undefined): string | null => {
  const single = Array.isArray(value) ? value[0] : value;
  if (!single) return null;
  // Defensive cap — these are only ever short server-set messages.
  return single.slice(0, 200);
};

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const handle = await resolveHandle(params);
  const payload = handle ? await loadPage(handle) : null;

  if (!payload) {
    return { title: "Page not found · Memo", robots: { index: false } };
  }

  // Private-safe metadata for anything that isn't a public page: no bio, no
  // cover, no post details.
  if (payload.access === "gated") {
    return {
      title: `@${payload.gate.pageHandle} · Memo`,
      description: "A private page shared with Memo.",
      robots: { index: false },
    };
  }

  const { page } = payload;
  const displayTitle = page.pageTitle ?? `@${page.pageHandle}`;
  const fullTitle = `${displayTitle} (@${page.pageHandle}) · Memo`;

  if (!page.isPublic) {
    // Viewer-only render of a private page — keep crawler metadata generic.
    return {
      title: fullTitle,
      description: "A private page shared with Memo.",
      robots: { index: false },
    };
  }

  const description =
    page.bio ??
    `${page.postCount} ${page.postCount === 1 ? "memory" : "memories"} shared with Memo`;
  const images = page.coverPhotoUrl ? [page.coverPhotoUrl] : undefined;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: `${displayTitle} (@${page.pageHandle})`,
      description,
      type: "profile",
      ...(images ? { images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: `${displayTitle} (@${page.pageHandle})`,
      description,
      ...(images ? { images } : {}),
    },
  };
}

function GrantedView({ payload }: { payload: GrantedPayload }) {
  const { page, posts } = payload;
  const title = page.pageTitle ?? `@${page.pageHandle}`;
  const initial =
    (page.pageTitle ?? page.pageHandle).trim().charAt(0).toUpperCase() || "@";

  return (
    <main className="profile">
      <header>
        <div className="head-row">
          {page.coverPhotoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cover" src={page.coverPhotoUrl} alt="" />
          ) : (
            <div className="cover-fallback" aria-hidden="true">
              {initial}
            </div>
          )}
          <div className="head-info">
            <h1>{title}</h1>
            <div className="handle">@{page.pageHandle}</div>
            <div className="meta">
              <b>{page.postCount}</b> {page.postCount === 1 ? "post" : "posts"}
            </div>
          </div>
        </div>
        {page.bio ? <p className="bio">{page.bio}</p> : null}
      </header>
      <div className="rule" />
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <div className="empty">No posts yet</div>
      )}
    </main>
  );
}

function GateView({
  payload,
  handle,
  loginError,
  passwordError,
}: {
  payload: GatedPayload;
  handle: string;
  loginError: string | null;
  passwordError: string | null;
}) {
  const { gate } = payload;
  const title = gate.pageTitle ?? `@${gate.pageHandle}`;
  const login = loginAction.bind(null, handle);
  const unlock = passwordAction.bind(null, handle);

  return (
    <main className="gate-main">
      <div className="gate">
        <div className="glyph">
          <LockIcon />
        </div>
        <h1>{title}</h1>
        <div className="handle">@{gate.pageHandle}</div>
        <p className="note">This page is private.</p>
        <form action={login}>
          <h2 className="form-title">Sign in with your Memo account</h2>
          {loginError ? (
            <div className="err" role="alert">
              {loginError}
            </div>
          ) : null}
          <label className="field-label" htmlFor="gate-email">
            Email
          </label>
          <input
            id="gate-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <label className="field-label" htmlFor="gate-password">
            Password
          </label>
          <input
            id="gate-password"
            type="password"
            name="password"
            placeholder="Your password"
            required
            autoComplete="current-password"
          />
          <button type="submit" className="btn primary">
            Sign in
          </button>
        </form>
        {gate.hasWebPassword ? (
          <>
            <div className="or" aria-hidden="true" />
            <form action={unlock}>
              <h2 className="form-title">Or enter the page password</h2>
              {passwordError ? (
                <div className="err" role="alert">
                  {passwordError}
                </div>
              ) : null}
              <label className="field-label" htmlFor="gate-page-password">
                Page password
              </label>
              <input
                id="gate-page-password"
                type="password"
                name="password"
                placeholder="Shared by the page owner"
                required
                autoComplete="off"
              />
              <button type="submit" className="btn secondary">
                Unlock
              </button>
            </form>
          </>
        ) : null}
      </div>
    </main>
  );
}

export default async function AlbumPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const handle = await resolveHandle(params);
  if (!handle) notFound();

  const payload = await loadPage(handle);
  if (!payload) notFound();

  if (payload.access === "granted") {
    return <GrantedView payload={payload} />;
  }

  const sp = await searchParams;
  return (
    <GateView
      payload={payload}
      handle={handle}
      loginError={firstParam(sp.login_error)}
      passwordError={firstParam(sp.password_error)}
    />
  );
}
