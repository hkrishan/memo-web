import type { Metadata } from "next";
import Image from "next/image";
import { LockIcon, PhotoIcon, PagesIcon, SparkIcon } from "@/components/icons";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Memo — memories, shared with the people who were there",
  description:
    "Memo gives every trip, party and era its own quiet page — photos and videos in full quality, behind a link you control.",
  openGraph: {
    title: "Memo — memories, shared with the people who were there",
    description:
      "Every trip, party and era gets its own quiet page — photos and videos in full quality, behind a link you control.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Memo — memories, shared with the people who were there",
    description:
      "Every trip, party and era gets its own quiet page — photos and videos in full quality, behind a link you control.",
  },
};

// TODO: point at the App Store listing once it's live.
const GET_APP_HREF = "mailto:hugo@pollflow.io?subject=Memo%20early%20access";

const FEATURES = [
  {
    icon: <LockIcon />,
    title: "Private by default",
    body: "Every page starts locked. Viewers sign in with their Memo account, or use a page password you hand out — you decide who gets in.",
  },
  {
    icon: <PhotoIcon />,
    title: "True to life",
    body: "Photos and videos keep their real aspect ratio and full quality. A masonry wall of moments, not a cropped grid.",
  },
  {
    icon: <PagesIcon />,
    title: "One page per memory",
    body: "The trip, the wedding, the era — each gets its own page at @yourhandle. Send one link and everyone's caught up.",
  },
  {
    icon: <SparkIcon />,
    title: "No feed, no noise",
    body: "No followers, no algorithm, no ads. Just the people who were there, and the memory itself.",
  },
];

const FAQS = [
  {
    q: "Who can see my page?",
    a: "Only the people you let in. Every page starts locked — viewers sign in with their Memo account or use a page password you hand out, and you can open a page up whenever you like.",
  },
  {
    q: "Do photos lose quality?",
    a: "No. Photos and videos keep their original resolution and true aspect ratio — nothing gets cropped or compressed into a grid.",
  },
  {
    q: "Do my friends need the app?",
    a: "No. A Memo page is a normal link that opens in any browser — friends just sign in, or type the password you shared.",
  },
  {
    q: "What does it cost?",
    a: "Memo is in early access — request an invite and we'll get you set up.",
  },
];

const MARQUEE = [
  "The trip",
  "The wedding",
  "The era",
  "The reunion",
  "The tour",
  "The summer",
];

const STEPS = [
  {
    n: "01",
    title: "Create your page",
    body: "Claim a handle and give the memory a name.",
  },
  {
    n: "02",
    title: "Fill it up",
    body: "Add photos and videos from everyone. Captions optional, quality untouched.",
  },
  {
    n: "03",
    title: "Share the link",
    body: "One link for the group chat. Keep it open, or lock it behind a password.",
  },
];

export default function Home() {
  return (
    <main className="landing">
      <Reveal />

      <header className="lp-navbar">
        <nav className="lp-nav lp-wrap">
          <div className="lp-brand">
            <Image src="/logo-black.png" alt="" width={34} height={24} priority />
            <span>Memo</span>
          </div>
          <a className="lp-btn lp-btn-small primary" href={GET_APP_HREF}>
            Get the app
          </a>
        </nav>
      </header>

      <section className="lp-hero lp-wrap">
        <div className="lp-hero-copy">
          <span className="lp-badge">
            <LockIcon /> Private photo sharing
          </span>
          <h1>
            Memories, shared with the people <em>who were there.</em>
          </h1>
          <p className="lp-sub">
            Memo gives every trip, party and era its own quiet page — photos
            and videos in full quality, behind a link you control.
          </p>
          <div className="lp-actions">
            <a className="lp-btn primary" href={GET_APP_HREF}>
              Get the app
            </a>
            <a className="lp-btn ghost" href="#how">
              How it works
            </a>
          </div>
        </div>

        <div className="lp-visual" aria-hidden="true">
          <div className="lp-stack">
            <div className="lp-polaroid lp-p3">
              <div className="lp-photo lp-g3" />
            </div>
            <div className="lp-polaroid lp-p2">
              <div className="lp-photo lp-g2" />
            </div>
            <div className="lp-polaroid lp-p1">
              <div className="lp-photo lp-g1" />
              <div className="lp-polaroid-meta">
                <span>Golden hour, last day</span>
                <span className="lp-likes">♥ 12</span>
              </div>
            </div>
            <div className="lp-chip lp-chip-handle">@summer-24</div>
            <div className="lp-chip lp-chip-lock">
              <LockIcon /> Private
            </div>
          </div>
        </div>
      </section>

      <div className="lp-marquee" aria-hidden="true">
        <div className="lp-marquee-track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span className="lp-marquee-item" key={i}>
              <em>{word}</em>
              <i>—</i>
            </span>
          ))}
        </div>
      </div>

      <section className="lp-features lp-wrap">
        <div className="lp-features-grid" data-reveal>
          {FEATURES.map((f) => (
            <article className="lp-card" key={f.title}>
              <div className="lp-card-icon">{f.icon}</div>
              <h2>{f.title}</h2>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-preview lp-wrap">
        <span className="lp-eyebrow" data-reveal>
          The page
        </span>
        <h2 className="lp-section-title" data-reveal>
          One link opens a page like this
        </h2>
        <div className="lp-browser" data-reveal>
          <div className="lp-browser-bar">
            <span className="lp-mac-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="lp-url">memo · @maya</span>
          </div>
          <div className="lp-browser-body">
            <div className="lp-preview-head">
              <span className="lp-preview-avatar" aria-hidden="true" />
              <div className="lp-preview-id">
                <strong>Lisbon, June &rsquo;25</strong>
                <span>@maya · shared with 6 friends</span>
              </div>
              <span className="lp-preview-lock">
                <LockIcon />
              </span>
            </div>
            <div className="lp-preview-masonry" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <div className={`lp-tile lp-t${i + 1}`} key={i}>
                  {i === 1 && <span className="lp-tile-heart">♥ 12</span>}
                  {i === 6 && <span className="lp-tile-heart">♥ 4</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="lp-how lp-wrap" id="how">
        <span className="lp-eyebrow" data-reveal>
          How it works
        </span>
        <h2 className="lp-section-title" data-reveal>
          Three steps, one link
        </h2>
        <div className="lp-steps">
          {STEPS.map((s) => (
            <div className="lp-step" data-reveal key={s.n}>
              <span className="lp-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-faq lp-wrap">
        <span className="lp-eyebrow" data-reveal>
          Questions
        </span>
        <h2 className="lp-section-title" data-reveal>
          Good to know
        </h2>
        <div className="lp-faq-list" data-reveal>
          {FAQS.map((f) => (
            <details className="lp-faq-item" key={f.q}>
              <summary>
                {f.q}
                <span className="lp-faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="lp-cta-band lp-wrap">
        <div className="lp-cta-inner" data-reveal>
          <Image src="/logo-white.png" alt="" width={57} height={40} />
          <h2>
            Keep the memory.
            <br />
            Share the link.
          </h2>
          <p>Memo is in early access — ask us for an invite.</p>
          <a className="lp-btn inverted" href={GET_APP_HREF}>
            Request early access
          </a>
        </div>
      </section>
    </main>
  );
}
