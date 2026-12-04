/** Image fixe légère (SVG) du dispositif conceptuel — affiche initiale et repli sans WebGL. */
export default function DevicePoster({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <linearGradient id="dp-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dde5eb" />
        </linearGradient>
        <linearGradient id="dp-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c4f80" />
          <stop offset="1" stopColor="#0e2c47" />
        </linearGradient>
        <radialGradient id="dp-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0b253c" stopOpacity="0.22" />
          <stop offset="1" stopColor="#0b253c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="240" cy="318" rx="170" ry="22" fill="url(#dp-shadow)" />
      {/* sangle */}
      <path d="M92 196 C 80 290, 400 290, 388 196" fill="none" stroke="#2b3a48" strokeWidth="26" strokeLinecap="round" />
      <path d="M92 196 C 80 290, 400 290, 388 196" fill="none" stroke="#3d4f60" strokeWidth="2" strokeDasharray="6 8" />
      {/* boîtier */}
      <path d="M120 150 L 240 112 L 360 150 L 360 200 L 240 240 L 120 200 Z" fill="url(#dp-shell)" stroke="#c9d4dc" />
      <path d="M120 200 L 240 240 L 360 200 L 360 214 L 240 254 L 120 214 Z" fill="#0b253c" />
      {/* panneau solaire */}
      <path d="M138 146 L 240 114 L 342 146 L 240 180 Z" fill="#f4b942" />
      <path d="M146 146 L 240 117 L 334 146 L 240 176 Z" fill="url(#dp-panel)" />
      <g stroke="#ffffff" strokeOpacity="0.22">
        <path d="M177 136 L 271 167 M 208 127 L 302 157 M 240 117 L 240 176" />
        <path d="M193 161 L 287 131 M 170 153 L 264 124" />
      </g>
      {/* LED */}
      <path d="M210 222 L 270 203" stroke="#12b886" strokeWidth="5" strokeLinecap="round" />
      <circle cx="240" cy="270" r="9" fill="#12b886" />
    </svg>
  );
}
