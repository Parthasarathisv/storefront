export default function ProductPlaceholder() {
  return (
    <svg
      className="product-card__placeholder"
      viewBox="0 0 120 90"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="112" height="70" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <line x1="4" y1="18" x2="116" y2="18" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <circle cx="14" cy="11" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="22" cy="11" r="2" fill="currentColor" opacity="0.5" />
      <rect x="16" y="30" width="34" height="34" rx="2" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="60" y1="32" x2="104" y2="32" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <line x1="60" y1="42" x2="104" y2="42" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <line x1="60" y1="52" x2="90" y2="52" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <line x1="4" y1="82" x2="116" y2="82" stroke="currentColor" strokeWidth="2.5" />
      <line x1="20" y1="74" x2="20" y2="82" stroke="currentColor" strokeWidth="2.5" />
      <line x1="100" y1="74" x2="100" y2="82" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
