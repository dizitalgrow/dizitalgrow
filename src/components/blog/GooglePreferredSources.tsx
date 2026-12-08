const PREFERRED_SOURCE_URL = "https://www.google.com/preferences/source?q=dizitalgrow.in";

function GoogleLogo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10 10 0 0 1-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1Z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.9-12.3-9.1H4.4v5.7A22 22 0 0 0 24 46Z" />
      <path fill="#FBBC05" d="M11.7 28.1a13.2 13.2 0 0 1 0-8.2v-5.7H4.4a22 22 0 0 0 0 19.6l7.3-5.7Z" />
      <path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3A22 22 0 0 0 4.4 14.2l7.3 5.7C13.4 14.7 18.3 10.8 24 10.8Z" />
    </svg>
  );
}

/** "Add DizitalGrow as a preferred source on Google" box. */
export function GooglePreferredSources() {
  return (
    <aside className="pref" aria-label="Add DizitalGrow as a preferred source on Google">
      <span className="gl">
        <GoogleLogo size={22} />
      </span>
      <div className="tx">
        <p style={{ font: "700 18px/1.3 var(--font-head)", color: "#0A0A0A" }}>See our guides first on Google</p>
        <p className="muted" style={{ fontSize: 14, lineHeight: 1.5 }}>
          Add DizitalGrow as a preferred source, and Google will show our articles more often in Top Stories when
          you search.
        </p>
      </div>
      <a className="sbtn" href={PREFERRED_SOURCE_URL} target="_blank" rel="noopener noreferrer">
        <GoogleLogo size={18} />
        Add as preferred source
      </a>
    </aside>
  );
}

/** Compact "Follow on Google" link for the article side rail. */
export function GooglePreferredSourceLink() {
  return (
    <a className="btn p sm" href={PREFERRED_SOURCE_URL} target="_blank" rel="noopener noreferrer">
      Follow on Google
    </a>
  );
}
