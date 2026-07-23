import type { Metadata } from "next";
import { PhotoIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found · Memo",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="gate-main">
      <div className="gate">
        <div className="glyph">
          <PhotoIcon />
        </div>
        <h1>Page not found</h1>
        <p className="note">
          This page doesn&apos;t exist or may have been removed.
        </p>
      </div>
    </main>
  );
}
