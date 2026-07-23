import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Memo",
  description:
    "The terms that govern your use of Memo, including our content rules, reporting and blocking tools, and moderation policy.",
};

const CONTACT_EMAIL = "hugo@pollflow.io";

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p className="legal-updated">Last updated: July 23, 2026</p>

      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the
        Memo mobile app and website (the &ldquo;Service&rdquo;), operated by
        Memo (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account or
        using the Service, you agree to these Terms and to our{" "}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do
        not use the Service.
      </p>

      <h2>Your account</h2>
      <p>
        You must be at least 13 years old to use Memo. You sign in with your
        phone number via an SMS code; you are responsible for keeping access
        to that phone number secure and for activity that happens under your
        account. Provide accurate information and let us know if you believe
        your account has been compromised.
      </p>

      <h2>Your content and the license you grant us</h2>
      <p>
        You keep ownership of the photos, videos, captions and messages you
        upload (&ldquo;your content&rdquo;). So that we can run the Service,
        you grant us a worldwide, non-exclusive, royalty-free license to host,
        store, reproduce, transmit, resize and display your content — solely
        for the purpose of operating, providing and improving the Service, and
        only to the people you share it with. This license ends when you
        delete the content or your account, except for residual backup copies
        that are purged within 30 days, and content other members are entitled
        to keep because you shared it into their albums.
      </p>
      <p>
        You are responsible for your content. Only upload content you have the
        right to share, and respect the privacy of the people in your photos.
      </p>

      <h2>Content rules: zero tolerance</h2>
      <p>
        Memo has <strong>zero tolerance for objectionable content and abusive
        behavior</strong>. This includes, without limitation: sexual content
        involving minors, non-consensual intimate imagery, harassment,
        bullying, threats, hate speech, graphic violence, and any content that
        is illegal where you or we operate.
      </p>
      <ul>
        <li>
          <strong>Reporting.</strong> You can report any photo, video, message
          or user directly in the app.
        </li>
        <li>
          <strong>Blocking.</strong> You can block any user in the app;
          blocked users cannot interact with you or see your activity.
        </li>
        <li>
          <strong>Moderation.</strong> We review every report and act on
          objectionable content <strong>within 24 hours</strong> — by removing
          the content and, where warranted, ejecting or permanently banning
          the user who posted it.
        </li>
      </ul>
      <p>
        You can also report content or users by emailing{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Acceptable use</h2>
      <p>When using the Service, you agree not to:</p>
      <ul>
        <li>upload or share content that violates the content rules above;</li>
        <li>
          upload content that infringes someone else&rsquo;s intellectual
          property, privacy or other rights;
        </li>
        <li>
          impersonate any person, or misrepresent your affiliation with any
          person or organization;
        </li>
        <li>
          attempt to gain unauthorized access to accounts, albums or systems,
          or to probe, scan or test the vulnerability of the Service;
        </li>
        <li>
          use the Service to send spam, or scrape, harvest or collect data
          about other users;
        </li>
        <li>
          interfere with the operation of the Service or circumvent access
          controls such as album privacy or passwords.
        </li>
      </ul>

      <h2>Termination</h2>
      <p>
        You may stop using the Service and delete your account at any time
        (see <Link href="/account-deletion">Account deletion</Link>). We may
        suspend or terminate your access — immediately and without prior
        notice in serious cases — if you violate these Terms, if required by
        law, or if we discontinue the Service. Sections of these Terms that by
        their nature should survive termination (including the disclaimer and
        limitation of liability) survive.
      </p>

      <h2>Disclaimer of warranties</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo;, without warranties of any kind, express or implied,
        including implied warranties of merchantability, fitness for a
        particular purpose and non-infringement. We do not warrant that the
        Service will be uninterrupted, error-free or secure, or that content
        will never be lost — keep your own copies of irreplaceable photos and
        videos.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Memo and its operators will
        not be liable for any indirect, incidental, special, consequential or
        punitive damages, or for any loss of data, profits or goodwill,
        arising out of or related to your use of the Service. Our total
        liability for any claim arising out of the Service is limited to the
        greater of the amount you paid us in the 12 months before the claim
        and EUR 50. Nothing in these Terms excludes liability that cannot be
        excluded under applicable law.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. If we make material
        changes, we will notify you in the app or by other reasonable means
        before they take effect. Continuing to use the Service after changes
        take effect means you accept the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </>
  );
}
