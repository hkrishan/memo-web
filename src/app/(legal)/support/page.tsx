import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support — Memo",
  description:
    "Get help with Memo: contact support, read the FAQ, and find our privacy policy and terms.",
};

const CONTACT_EMAIL = "hugo@pollflow.io";

const FAQ = [
  {
    q: "How do I log in?",
    a: "Memo uses your phone number — no passwords. Enter your number in the app and we text you a one-time SMS code. Type the code and you're in. If the code doesn't arrive within a minute, check your number and request a new one.",
  },
  {
    q: "How do invites work?",
    a: "Every album lives at its own page (@yourhandle). To bring people in, share the album link — members can open it after signing in with their Memo account, or with the album password if the owner set one. Whoever has access can view the album and, if they're a member, add their own photos and chat.",
  },
  {
    q: "How do I delete my account?",
    a: "In the app, go to Profile → Settings → Delete account. This permanently deletes your account and all content only you own. No app access? Email us and we'll process the deletion for you — see the account deletion page below.",
  },
  {
    q: "How do I report content or block someone?",
    a: "Open the photo, video, message or profile and use the Report option in its menu; to stop someone interacting with you entirely, choose Block on their profile. We review every report and act on objectionable content within 24 hours. You can also report anything by email.",
  },
];

export default function SupportPage() {
  return (
    <>
      <h1>Support</h1>
      <p className="legal-updated">We usually reply within one business day.</p>

      <p>
        Need help with Memo, found a bug, or want to report something? Email
        us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and
        include the phone number on your account so we can find it (never send
        your SMS login code — we will never ask for it).
      </p>

      <h2>Frequently asked questions</h2>
      {FAQ.map((item) => (
        <section key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </section>
      ))}

      <h2>Useful links</h2>
      <ul>
        <li>
          <Link href="/privacy">Privacy Policy</Link> — what data we collect
          and how we handle it.
        </li>
        <li>
          <Link href="/terms">Terms of Service</Link> — the rules of the
          service, including our content and moderation policy.
        </li>
        <li>
          <Link href="/account-deletion">Account deletion</Link> — how to
          delete your Memo account and what gets removed.
        </li>
      </ul>
    </>
  );
}
