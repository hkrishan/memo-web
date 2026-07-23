import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Memo",
  description:
    "How Memo collects, uses, stores and protects your data — and how to delete your account.",
};

const CONTACT_EMAIL = "hugo@pollflow.io";

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: July 23, 2026</p>

      <p>
        Memo (&ldquo;Memo&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a
        private shared-photo-album app. This policy explains what data we
        collect when you use the Memo mobile app and the Memo website, why we
        collect it, and the choices you have. The short version: we collect
        only what we need to run the service, we share your content only with
        the people you share it with, and we never sell your data.
      </p>

      <h2>Data we collect</h2>
      <ul>
        <li>
          <strong>Account information.</strong> Your phone number (used to sign
          in via SMS code), your name, and an optional avatar photo.
        </li>
        <li>
          <strong>Content you upload.</strong> Photos and videos you add to
          albums, together with any captions you write.
        </li>
        <li>
          <strong>Chat messages.</strong> Messages you send in album chats.
        </li>
        <li>
          <strong>Push notification tokens.</strong> A device token that lets
          us deliver notifications (for example, when someone adds photos to a
          shared album).
        </li>
        <li>
          <strong>Device information and diagnostics.</strong> Basic technical
          data such as device model, operating system version, app version,
          language, and crash or error reports, used to keep the app working
          reliably.
        </li>
      </ul>

      <h2>How we use your data</h2>
      <ul>
        <li>To create and operate your account and the albums you join.</li>
        <li>
          To store and display the photos, videos, captions and messages you
          and other album members share.
        </li>
        <li>To send push notifications you have enabled.</li>
        <li>
          To keep the service secure, prevent abuse, and enforce our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </li>
        <li>To diagnose and fix crashes, bugs and performance problems.</li>
        <li>To respond when you contact us for support.</li>
      </ul>
      <p>
        We do not use your photos, videos or messages for advertising, and we
        do not sell your personal data to anyone.
      </p>

      <h2>Where your data is stored</h2>
      <p>
        Your data is stored and processed on cloud infrastructure operated by
        reputable hosting providers. Media files and database records are
        protected with access controls and encrypted in transit.
      </p>
      <p>
        If you are located in the European Union or European Economic Area,
        your data may be processed on servers outside your country. Where that
        happens, we rely on appropriate safeguards such as the European
        Commission&rsquo;s Standard Contractual Clauses. Our legal bases for
        processing are performance of our contract with you (running the
        service), our legitimate interest in keeping the service secure and
        reliable, and your consent where required (for example, push
        notifications).
      </p>

      <h2>Who can see your data</h2>
      <ul>
        <li>
          <strong>Album members.</strong> Content you add to an album (photos,
          videos, captions, chat messages) is visible to the other members of
          that album, and to anyone a member shares the album link with if the
          album owner has made the page link-accessible. Your name and avatar
          are visible to people you share albums with.
        </li>
        <li>
          <strong>Service providers.</strong> We use a small number of
          providers to run Memo — cloud hosting and storage, SMS delivery for
          sign-in codes, and push notification delivery. They process data
          only on our instructions and only to provide those services.
        </li>
        <li>
          <strong>Legal requirements.</strong> We may disclose data if required
          by law, or to protect the rights, safety or property of Memo or its
          users.
        </li>
      </ul>
      <p>
        We never sell your personal data, and we do not share it with
        advertisers or data brokers.
      </p>

      <h2>How long we keep your data</h2>
      <p>
        We keep your data for as long as your account exists. If you delete a
        photo, video or message, it is removed from the service; residual
        copies in backups are purged within 30 days. If you delete your
        account, the retention rules below apply.
      </p>

      <h2>Deleting your account</h2>
      <p>
        You can delete your account at any time in the app: go to{" "}
        <strong>Profile → Settings → Delete account</strong>. This permanently
        deletes your account information and all content that only you own. If
        you no longer have access to the app, email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from a way we
        can verify (or include the phone number on the account) and we will
        process the deletion for you. See{" "}
        <Link href="/account-deletion">Account deletion</Link> for full
        details of what is deleted and how long it takes.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct,
        export, or delete your personal data, to object to or restrict certain
        processing, and to lodge a complaint with your local data protection
        authority. To exercise any of these rights, contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Children</h2>
      <p>
        Memo is not directed at children under 13, and we do not knowingly
        collect personal data from children under 13. If you believe a child
        under 13 has created an account, contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. If we make material
        changes, we will notify you in the app or by other reasonable means
        before the changes take effect. The &ldquo;Last updated&rdquo; date at
        the top shows the current version.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy or this policy? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
