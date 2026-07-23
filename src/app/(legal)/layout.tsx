import Image from "next/image";
import Link from "next/link";

/**
 * Shared shell for the info/legal pages (/privacy, /terms, /support,
 * /account-deletion): landing-style nav on top, centered prose column below.
 */
export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="legal-main">
      <nav className="lp-nav lp-wrap">
        <Link className="lp-brand" href="/">
          <Image src="/logo-black.png" alt="" width={34} height={24} priority />
          <span>Memo</span>
        </Link>
        <Link className="lp-btn lp-btn-small ghost" href="/support">
          Support
        </Link>
      </nav>
      <article className="legal lp-wrap">{children}</article>
    </main>
  );
}
