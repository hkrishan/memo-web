import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account Deletion — Memo",
  description:
    "How to permanently delete your Memo account and data, in the app or by email.",
};

const CONTACT_EMAIL = "hugo@pollflow.io";

export default function AccountDeletionPage() {
  return (
    <>
      <h1>Delete your Memo account</h1>
      <p className="legal-updated">Last updated: July 23, 2026</p>

      <p>
        You can permanently delete your Memo account and its data at any time.
        There are two ways to do it.
      </p>

      <h2>Option 1: In the app</h2>
      <p>
        Go to <strong>Profile → Settings → Delete account</strong> and confirm.
        Deletion starts immediately — your account stops working right away
        and you are signed out on all devices.
      </p>

      <h2>Option 2: By email (no app access needed)</h2>
      <p>
        If you no longer have the app or can&rsquo;t sign in, email{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=Memo%20account%20deletion%20request`}
        >
          {CONTACT_EMAIL}
        </a>{" "}
        with the subject &ldquo;Account deletion request&rdquo; and the phone
        number your account is registered to. We will verify that you control
        the account (for example, by contacting that phone number) and then
        delete it. Email requests are typically processed within a few
        business days, and always within 30 days.
      </p>

      <h2>What gets deleted</h2>
      <ul>
        <li>
          Your account information: phone number, name and avatar.
        </li>
        <li>
          All photos, videos and captions that only you own, including the
          content of albums you created.
        </li>
        <li>Your chat messages in album chats.</li>
        <li>Your push notification tokens and device records.</li>
        <li>Your membership in any shared albums.</li>
      </ul>
      <p>
        Deletion is permanent and cannot be undone — download anything you
        want to keep first.
      </p>

      <h2>Timing and residual data</h2>
      <p>
        Your account and content are removed from the service as soon as the
        deletion is processed. Residual copies in encrypted backups are purged
        automatically within 30 days. We may retain a minimal record where the
        law requires it (for example, evidence of a handled abuse report), and
        content you contributed to other people&rsquo;s albums may remain
        visible to those members where they are entitled to keep it.
      </p>

      <h2>Questions</h2>
      <p>
        See our <Link href="/privacy">Privacy Policy</Link> for full details on
        data handling, or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
