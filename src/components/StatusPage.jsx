/*
 * ---------------------------------------------------------
 * StatusPage
 * ---------------------------------------------------------
 *
 * Shown in place of the whole app while VITE_MAINTENANCE=true
 * (see main.jsx). VITE_MAINTENANCE_UNTIL optionally sets the
 * return date shown to users, as an ISO date, e.g. 2026-12-01.
 */

function formatReturnDate(raw) {
  if (!raw) return null;
  const date = new Date(`${raw}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function StatusPage({ returnDate }) {
  const formatted = formatReturnDate(returnDate);

  return (
    <main className="status-page">
      <div className="status-card">
        <img src="/logo.svg" alt="Adanse" className="status-logo" />

        <span className="status-badge">
          <span className="status-dot" aria-hidden="true" />
          Temporarily offline
        </span>

        <h1 className="status-title">We'll be back soon</h1>

        <p className="status-text">
          Adanse is temporarily unavailable while we upgrade our servers.
          {formatted ? (
            <>
              {" "}We expect to be back on <strong>{formatted}</strong>.
            </>
          ) : (
            " We expect to be back shortly."
          )}
        </p>

        <p className="status-text status-text-muted">
          Your projects, datasets and credits are safe. Nothing you've saved
          has been lost. Thank you for your patience.
        </p>

        <footer className="status-footer">
          <a href="/privacy">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="/terms">Terms</a>
        </footer>
      </div>
    </main>
  );
}
