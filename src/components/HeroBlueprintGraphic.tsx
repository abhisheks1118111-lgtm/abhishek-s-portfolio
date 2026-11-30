import { motion } from 'framer-motion';

export function HeroBlueprintGraphic() {
  return (
    <div
      className="relative w-full max-w-[560px] mx-auto select-none"
      aria-hidden="true"
    >
      {/* CAD Sheet Frame */}
      <div className="relative rounded border border-[#174A86]/70 bg-[#071B38]/90 p-4 sm:p-6 shadow-2xl">
        {/* Corner Registration Marks */}
        <span className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#E8B64C]" />
        <span className="absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#E8B64C]" />
        <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#E8B64C]" />
        <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#E8B64C]" />

        {/* Blueprint Sheet Header */}
        <div className="flex items-center justify-between border-b border-[#174A86]/50 pb-2.5 mb-4 font-mono text-[10px] tracking-widest text-slate-400">
          <span>SCHEMATIC // EEE-GRID-01</span>
          <span className="text-[#E8B64C]">SCALE 1:1 // MBCET</span>
        </div>

        {/* Technical SVG Diagram: Transmission Tower + Microchip + Circuit Traces */}
        <svg
          viewBox="0 0 520 390"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="miniGrid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#174A86"
                strokeOpacity="0.28"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>

          {/* Inner Grid Background */}
          <rect width="520" height="390" fill="url(#miniGrid)" rx="2" />

          {/* Coordinate Axis Borders */}
          <line x1="24" y1="24" x2="496" y2="24" stroke="#174A86" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="24" y1="366" x2="496" y2="366" stroke="#174A86" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="24" y1="24" x2="24" y2="366" stroke="#174A86" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="496" y1="24" x2="496" y2="366" stroke="#174A86" strokeOpacity="0.6" strokeWidth="1" />

          {/* HIGH-VOLTAGE TRANSMISSION TOWER (Left Quadrant) */}
          <g stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Tower Base & Main Lattice Legs */}
            <path d="M90 336 L122 86 L138 86 L170 336" stroke="#E2E8F0" strokeWidth="1.5" />
            <path d="M130 56 L122 86 M130 56 L138 86" stroke="#E8B64C" strokeWidth="1.4" />
            <circle cx="130" cy="54" r="2.5" fill="#E8B64C" stroke="none" />

            {/* Cross-arms */}
            <path d="M74 118 L186 118 L168 106 L92 106 Z" stroke="#E8B64C" strokeWidth="1.3" />
            <path d="M64 166 L196 166 L174 152 L86 152 Z" />
            <path d="M78 214 L182 214 L164 202 L96 202 Z" />

            {/* Lattice Bracing */}
            <path d="M104 246 L160 286 M156 246 L100 286" strokeOpacity="0.7" />
            <path d="M98 286 L166 336 M162 286 L94 336" strokeOpacity="0.7" />
            <path d="M112 166 L148 202 M148 166 L112 202" strokeOpacity="0.7" />
            <path d="M116 118 L144 152 M144 118 L116 152" strokeOpacity="0.7" />

            {/* Insulator Strings */}
            <line x1="74" y1="118" x2="74" y2="132" stroke="#E8B64C" />
            <line x1="186" y1="118" x2="186" y2="132" stroke="#E8B64C" />
            <line x1="64" y1="166" x2="64" y2="180" stroke="#E8B64C" />
            <line x1="196" y1="166" x2="196" y2="180" stroke="#E8B64C" />

            {/* Ground Reference Line */}
            <line x1="56" y1="336" x2="204" y2="336" stroke="#E8B64C" strokeWidth="1.5" />
          </g>

          {/* Transmission Power Bus Lines connecting Tower to Substation/IC */}
          <path
            d="M186 132 C225 148, 245 148, 272 130 L315 130"
            stroke="#E8B64C"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <motion.path
            d="M196 180 C230 194, 250 194, 276 180 L315 180"
            stroke="#60A5FA"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            initial={{ strokeDashoffset: 0, opacity: 0.85 }}
            animate={{ strokeDashoffset: -20, opacity: 1 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />

          {/* MICROCHIP / IC BLOCK (Upper Right Quadrant) */}
          <g transform="translate(315, 86)">
            <rect
              x="0"
              y="0"
              width="140"
              height="128"
              rx="3"
              fill="#061A37"
              stroke="#E8B64C"
              strokeWidth="1.5"
            />
            <rect
              x="12"
              y="12"
              width="116"
              height="104"
              rx="2"
              stroke="#174A86"
              strokeWidth="1"
            />
            {/* IC Pins Top & Bottom */}
            {[24, 46, 68, 90, 112].map((x) => (
              <g key={`pin-${x}`} stroke="#93C5FD" strokeWidth="1.4">
                <line x1={x} y1="-10" x2={x} y2="0" />
                <line x1={x} y1="128" x2={x} y2="138" />
              </g>
            ))}
            {/* IC Pins Left & Right */}
            {[28, 52, 76, 100].map((y) => (
              <g key={`side-${y}`} stroke="#93C5FD" strokeWidth="1.4">
                <line x1="-10" y1={y} x2="0" y2={y} />
                <line x1="140" y1={y} x2="150" y2={y} />
              </g>
            ))}
            {/* Internal Die Architecture */}
            <rect x="34" y="34" width="72" height="58" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="24" cy="24" r="3" fill="#E8B64C" />
            <text
              x="70"
              y="60"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              EEE-CORE
            </text>
            <text
              x="70"
              y="76"
              textAnchor="middle"
              fill="#E8B64C"
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
            >
              CTRL // MCU
            </text>
          </g>

          {/* CIRCUIT SCHEMATIC DIAGRAM (Lower Right Quadrant) */}
          <g transform="translate(230, 246)" stroke="#CBD5E1" strokeWidth="1.3">
            {/* Bus line from left */}
            <line x1="0" y1="36" x2="34" y2="36" />
            {/* Resistor symbol */}
            <polyline
              points="34,36 40,28 48,44 56,28 64,44 72,28 78,36"
              stroke="#E8B64C"
              strokeWidth="1.5"
            />
            <line x1="78" y1="36" x2="112" y2="36" />
            {/* Node */}
            <circle cx="112" cy="36" r="2.8" fill="#E8B64C" stroke="none" />

            {/* Shunt Capacitor down to Ground */}
            <line x1="112" y1="36" x2="112" y2="54" />
            <line x1="100" y1="54" x2="124" y2="54" stroke="#60A5FA" strokeWidth="1.8" />
            <line x1="100" y1="62" x2="124" y2="62" stroke="#60A5FA" strokeWidth="1.8" />
            <line x1="112" y1="62" x2="112" y2="80" />
            {/* Ground Symbol */}
            <line x1="100" y1="80" x2="124" y2="80" stroke="#E8B64C" />
            <line x1="104" y1="85" x2="120" y2="85" stroke="#E8B64C" />
            <line x1="108" y1="90" x2="116" y2="90" stroke="#E8B64C" />

            {/* Inductor Coil */}
            <line x1="112" y1="36" x2="136" y2="36" />
            <path
              d="M136 36 A6 6 0 0 1 148 36 A6 6 0 0 1 160 36 A6 6 0 0 1 172 36 A6 6 0 0 1 184 36"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <line x1="184" y1="36" x2="225" y2="36" />

            {/* Output Terminal & Probe */}
            <circle cx="228" cy="36" r="4" stroke="#E8B64C" fill="#061A37" strokeWidth="1.5" />

            {/* Sine Wave Scope Inset */}
            <rect x="160" y="56" width="84" height="36" rx="2" fill="#061A37" stroke="#174A86" />
            <motion.path
              d="M168 74 Q178 60, 188 74 T208 74 T228 74 T238 74"
              stroke="#E8B64C"
              strokeWidth="1.4"
              fill="none"
              initial={{ opacity: 0.65 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, repeat: Infinity, repeatType: 'reverse' }}
            />
          </g>

          {/* Technical Labels */}
          <text
            x="38"
            y="46"
            fill="#94A3B8"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            HV TRANSMISSION // TOWER-A1
          </text>
          <text
            x="232"
            y="256"
            fill="#94A3B8"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            RLC FILTER STAGE
          </text>
        </svg>

        {/* Blueprint Sheet Footer Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#174A86]/50 pt-3 font-mono text-[10px] text-slate-400">
          <span>SYS: POWER // EMBEDDED // CAD</span>
          <span className="text-slate-300">REV 2026.01</span>
        </div>
      </div>
    </div>
  );
}
