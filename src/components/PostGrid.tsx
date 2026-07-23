"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { WebPost, WebPostMedia } from "@/lib/api";

/** Compact relative age: 45s, 12m, 5h, 3d, 6w, 2y. */
const relativeTime = (iso: string): string => {
  const seconds = Math.max(
    1,
    Math.floor((Date.now() - new Date(iso).getTime()) / 1000),
  );
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  const weeks = Math.floor(days / 7);
  if (weeks < 52) return `${weeks}w`;
  return `${Math.floor(days / 365)}y`;
};

const HeartIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20.5S3.5 15.4 3.5 9.6a4.6 4.6 0 0 1 8.5-2.5 4.6 4.6 0 0 1 8.5 2.5c0 5.8-8.5 10.9-8.5 10.9z" />
  </svg>
);

const CommentIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.8-.3-4-1L3 20l1-5.5a8.5 8.5 0 1 1 17-3z" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const ChevronIcon = ({ dir }: { dir: "prev" | "next" }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {dir === "prev" ? <path d="M14.5 5.5L8 12l6.5 6.5" /> : <path d="M9.5 5.5L16 12l-6.5 6.5" />}
  </svg>
);

/**
 * Tile image with dead-media resilience: some media rows can reference
 * storage objects that no longer exist (404). Fall through candidate
 * sources — each media's full image first (thumbnails are too small for
 * the masonry columns and upscale blurry), then its thumbnail (videos:
 * thumbnail only) — and land on a quiet placeholder if nothing loads,
 * so a dead first media can never blank a whole tile.
 */
function TileImage({ media }: { media: WebPostMedia[] }) {
  const candidates = useMemo(() => {
    const list: string[] = [];
    for (const m of media) {
      if (m.mediaType === "image") list.push(m.url);
      if (m.thumbnailUrl) list.push(m.thumbnailUrl);
    }
    return list;
  }, [media]);
  const [candidateIndex, setCandidateIndex] = useState(0);

  if (candidateIndex >= candidates.length) {
    return (
      <span className="m-tile-fallback" aria-hidden="true">
        {"🖼"}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={candidates[candidateIndex]}
      alt=""
      loading="lazy"
      onError={() => setCandidateIndex((i) => i + 1)}
    />
  );
}

function Slide({
  media,
  onBackdropClick,
}: {
  media: WebPostMedia;
  onBackdropClick: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <div
      className="lb-slide"
      onClick={(e) => {
        // Empty space around the media counts as backdrop.
        if (e.target === e.currentTarget) onBackdropClick();
      }}
    >
      {media.mediaType === "video" ? (
        <video
          className="lb-media"
          controls
          playsInline
          poster={media.thumbnailUrl ?? undefined}
          src={media.url}
        />
      ) : imageFailed ? (
        <div className="lb-missing">
          <span aria-hidden="true">{"🖼"}</span>
          <p>This photo is no longer available</p>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="lb-media"
          src={media.url}
          alt=""
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}

function Lightbox({ post, onClose }: { post: WebPost; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const count = post.media.length;
  const multi = count > 1;

  // Lock body scroll and move focus into the dialog.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const page = useCallback((dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        page(1);
      } else if (e.key === "ArrowLeft") {
        page(-1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, page]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setIndex(
      Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth)),
    );
  };

  return (
    <div
      className="lb-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={post.caption ?? "Post"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="glass-btn lb-close"
        onClick={onClose}
        ref={closeRef}
        aria-label="Close post"
      >
        <CloseIcon />
      </button>

      {multi ? (
        <div className="glass-pill lb-count" aria-hidden="true">
          {index + 1}/{count}
        </div>
      ) : null}

      {multi ? (
        <button
          type="button"
          className="glass-btn lb-arrow lb-prev"
          onClick={() => page(-1)}
          disabled={index === 0}
          aria-label="Previous media"
        >
          <ChevronIcon dir="prev" />
        </button>
      ) : null}

      <div
        className="lb-track"
        ref={trackRef}
        onScroll={handleScroll}
        aria-live="polite"
      >
        {post.media.map((media, i) => (
          <Slide key={i} media={media} onBackdropClick={onClose} />
        ))}
      </div>

      {multi ? (
        <button
          type="button"
          className="glass-btn lb-arrow lb-next"
          onClick={() => page(1)}
          disabled={index === count - 1}
          aria-label="Next media"
        >
          <ChevronIcon dir="next" />
        </button>
      ) : null}

      <div className="lb-meta">
        {multi ? (
          <div className="lb-dots" aria-hidden="true">
            {post.media.map((_, i) => (
              <span key={i} className={i === index ? "dot on" : "dot"} />
            ))}
          </div>
        ) : null}
        {post.caption ? <p className="lb-caption">{post.caption}</p> : null}
        <div className="lb-stats">
          <span className="lb-time">{relativeTime(post.createdAt)}</span>
          <span className="lb-stat">
            <HeartIcon /> {post.likeCount}
          </span>
          <span className="lb-stat">
            <CommentIcon /> {post.commentCount}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function PostGrid({ posts }: { posts: WebPost[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const tileRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const close = useCallback(() => {
    setOpenIndex((current) => {
      // Return focus to the tile that opened the dialog.
      if (current !== null) {
        const tile = tileRefs.current[current];
        setTimeout(() => tile?.focus(), 0);
      }
      return null;
    });
  }, []);

  const openPost = openIndex !== null ? posts[openIndex] : undefined;

  return (
    <>
      <section className="masonry">
        {posts.map((post, i) => {
          const first = post.media[0];
          if (!first) return null;
          return (
            <button
              type="button"
              key={post.postId}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              className="m-tile"
              onClick={() => setOpenIndex(i)}
              aria-label={
                post.caption ? `Open post: ${post.caption.slice(0, 80)}` : "Open post"
              }
              aria-haspopup="dialog"
            >
              <TileImage media={post.media} />
              {post.media.length > 1 ? (
                <span className="badge multi" aria-hidden="true">
                  {"⧉"}
                </span>
              ) : first.mediaType === "video" ? (
                <span className="badge" aria-hidden="true">
                  {"▶︎"}
                </span>
              ) : null}
            </button>
          );
        })}
      </section>
      {openPost ? <Lightbox post={openPost} onClose={close} /> : null}
    </>
  );
}
