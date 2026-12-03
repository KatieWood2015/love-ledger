export default function RecurringBadge({ catColors }) {
  return (
    <span className="ll-rb" style={{ background: catColors.bg, color: catColors.text }}>
      <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 8a5.5 5.5 0 0 1 9.3-4" />
        <path d="M13.5 8a5.5 5.5 0 0 1-9.3 4" />
        <polyline points="12 1.5 12 4.5 9 4.5" />
        <polyline points="4 14.5 4 11.5 7 11.5" />
      </svg>
      Weekly
    </span>
  );
}
