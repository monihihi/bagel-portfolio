export const Logo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-label="manasa logo">
    <ellipse cx="32" cy="36" rx="28" ry="22" fill="#e0913c" />
    <ellipse cx="32" cy="31" rx="27" ry="20" fill="#f2b45f" />
    <ellipse cx="32" cy="32" rx="9" ry="5.5" fill="#fff" />
    <path d="M38 6h9l3 3h10v14H38z" fill="#1f5bff" />
    <path d="M38 11h22v12H38z" fill="#4d82ff" />
  </svg>
);

export const FolderGlyph = ({ color = "#5aa9ff", className = "w-10 h-8" }) => (
  <svg viewBox="0 0 48 38" className={className}>
    <path d="M2 6a3 3 0 0 1 3-3h12l4 4h22a3 3 0 0 1 3 3v3H2z" fill={color} style={{ filter: "brightness(.85)" }} />
    <rect x="2" y="10" width="44" height="26" rx="3" fill={color} />
    <rect x="2" y="10" width="44" height="4" rx="2" fill="#fff" opacity=".25" />
  </svg>
);
