export default function SchematicSVG() {
  return (
    <div
      className="schematic-container absolute hidden md:block pointer-events-none select-none"
      style={{
        right: -120,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 600,
        height: 600,
        zIndex: 0,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="radar-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Crosshair */}
        <line x1="270" y1="300" x2="330" y2="300" stroke="#10B981" strokeOpacity="0.3" strokeWidth="1" />
        <line x1="300" y1="270" x2="300" y2="330" stroke="#10B981" strokeOpacity="0.3" strokeWidth="1" />

        {/* Ring 1 — Outer */}
        <g className="schematic-outer">
          <circle cx="300" cy="300" r="280" stroke="#6B7A72" strokeDasharray="4 12" strokeOpacity="0.15" strokeWidth="1" />
          <circle cx="580" cy="300" r="3" fill="#10B981" transform="rotate(45 300 300)" />
        </g>

        {/* Ring 2 — Mid */}
        <g className="schematic-mid">
          <circle cx="300" cy="300" r="200" stroke="#6B7A72" strokeDasharray="2 8" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="300" cy="100" r="2.5" fill="#6B7A72" fillOpacity="0.5" />
          <circle cx="300" cy="500" r="2.5" fill="#6B7A72" fillOpacity="0.5" />
          <g opacity="0.2">
            {[30, 60, 120, 150, 210, 240, 300, 330].map((deg) => (
              <line key={deg} x1="300" y1="90" x2="300" y2="110" stroke="#6B7A72" transform={`rotate(${deg} 300 300)`} />
            ))}
          </g>
        </g>

        {/* Ring 3 — Inner */}
        <g className="schematic-inner">
          <circle cx="300" cy="300" r="130" stroke="#10B981" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="430" cy="300" r="3" fill="#10B981" />
          <path d="M 430 300 A 130 130 0 0 0 365 187" stroke="#10B981" strokeOpacity="0.6" strokeWidth="2.5" fill="none" />
        </g>

        {/* Radar sweep */}
        <g className="schematic-radar">
          <line x1="300" y1="300" x2="580" y2="300" stroke="#10B981" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M 300 300 L 580 300 A 280 280 0 0 0 542.4 160 Z" fill="url(#radar-grad)" opacity="0.3" />
        </g>

        {/* Center core */}
        <circle cx="300" cy="300" r="6" stroke="#10B981" strokeWidth="1" />
        <circle cx="300" cy="300" r="2" fill="#10B981" />

        {/* Static labels */}
        <text x="315" y="290" fill="#10B981" fontFamily="DM Mono" fontSize="9" fontWeight="500">SYS.ACTIVE</text>
        <text x="315" y="315" fill="#6B7A72" fontFamily="DM Mono" fontSize="9" fontWeight="500">v2.4.1</text>
        <text x="255" y="315" fill="#6B7A72" fontFamily="DM Mono" fontSize="9" fontWeight="500" textAnchor="end">NUE · DE</text>
      </svg>
    </div>
  );
}
