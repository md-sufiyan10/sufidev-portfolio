export default function Brand({ footer = false }) {
  return (
    <span className={`brand${footer ? " brand-footer" : ""}`}>
      <svg
        className="brand-mark"
        viewBox="0 0 42 42"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M2 20.5 16.3 5l8 4.5L10 25l-8-4.5Z" fill="currentColor" />
        <path
          d="m17 37 14.8-15.8-8-4.5L9 33l8 4Z"
          fill="currentColor"
          className="brand-mark-orange"
        />
        <path d="m20 7 8-4.5L40 10l-5 5-7-4-3 3-5-7Z" fill="currentColor" />
        <path d="m22 35 6-6 7 4-7 6-6-4Z" fill="currentColor" />
      </svg>
      <span className="brand-wording">
        <span className="brand-name">
          Sufi<span>Dev</span>
        </span>
        <span className="brand-tagline">JAVA · FULL-STACK</span>
      </span>
    </span>
  );
}
