"use client";

export default function PageError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="gate-main">
      <div className="gate">
        <h1>Something went wrong</h1>
        <p className="note">Please try again in a moment.</p>
        <form action={reset} style={{ marginTop: 24 }}>
          <button type="submit" className="btn secondary">
            Try again
          </button>
        </form>
      </div>
    </main>
  );
}
