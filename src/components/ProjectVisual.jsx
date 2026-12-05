export default function ProjectVisual({ projectId }) {
  if (projectId === 'self-portfolio') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e090c] via-[#0b0b10] to-[#130a0c]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 40%, rgba(239,68,68,0.45), transparent 60%)',
          }}
        />
        <svg viewBox="0 0 360 140" className="h-full w-full p-4" aria-hidden="true">
          <rect
            x="24"
            y="18"
            width="312"
            height="104"
            rx="10"
            fill="#09090d"
            stroke="rgba(255,255,255,0.09)"
          />
          <circle cx="42" cy="32" r="3" fill="#ef4444" />
          <circle cx="53" cy="32" r="3" fill="#f97316" />
          <circle cx="64" cy="32" r="3" fill="#3f3f46" />
          {/* Stylized Katana Slash Graphic */}
          <path
            d="M 55 96 Q 175 74 305 44 L 315 50 Q 185 82 55 101 Z"
            fill="url(#pvBlade)"
          />
          <path
            d="M 55 101 Q 185 82 315 50"
            stroke="#ef4444"
            strokeWidth="1.6"
            fill="none"
          />
          <defs>
            <linearGradient id="pvBlade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="60%" stopColor="#f4f4f5" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <text
            x="44"
            y="62"
            fill="#e4e4e7"
            fontSize="11"
            fontFamily="monospace"
            letterSpacing="3"
          >
            PG // KATANA UI
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'newsnest') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#100c08] via-[#0b0b10] to-[#120b09]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 30%, rgba(249,115,22,0.45), transparent 60%)',
          }}
        />
        <svg viewBox="0 0 360 140" className="h-full w-full p-4" aria-hidden="true">
          <rect
            x="24"
            y="18"
            width="312"
            height="104"
            rx="10"
            fill="#09090d"
            stroke="rgba(255,255,255,0.09)"
          />
          {/* Editorial Feed Cards */}
          <rect x="40" y="34" width="135" height="72" rx="6" fill="#14141a" stroke="rgba(249,115,22,0.35)" />
          <rect x="50" y="44" width="54" height="7" rx="3.5" fill="#f97316" />
          <rect x="50" y="59" width="110" height="6" rx="3" fill="#e4e4e7" fillOpacity="0.7" />
          <rect x="50" y="71" width="94" height="5" rx="2.5" fill="#71717a" />
          <rect x="50" y="82" width="102" height="5" rx="2.5" fill="#52525b" />

          <rect x="187" y="34" width="133" height="32" rx="6" fill="#14141a" stroke="rgba(255,255,255,0.08)" />
          <rect x="197" y="44" width="78" height="5" rx="2.5" fill="#e4e4e7" fillOpacity="0.65" />
          <rect x="197" y="54" width="54" height="4" rx="2" fill="#71717a" />

          <rect x="187" y="74" width="133" height="32" rx="6" fill="#14141a" stroke="rgba(255,255,255,0.08)" />
          <rect x="197" y="84" width="88" height="5" rx="2.5" fill="#e4e4e7" fillOpacity="0.65" />
          <rect x="197" y="94" width="60" height="4" rx="2" fill="#ef4444" fillOpacity="0.75" />
        </svg>
      </div>
    );
  }

  if (projectId === 'agentic-gdt') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#090d14] via-[#0b0b10] to-[#120a0d]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <svg viewBox="0 0 360 140" className="h-full w-full p-4" aria-hidden="true">
          {/* CAD Part Wireframe */}
          <rect
            x="64"
            y="36"
            width="136"
            height="68"
            rx="2"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <circle
            cx="132"
            cy="70"
            r="19"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <line x1="106" y1="70" x2="158" y2="70" stroke="#ef4444" strokeWidth="0.9" strokeDasharray="3 2" />
          <line x1="132" y1="44" x2="132" y2="96" stroke="#ef4444" strokeWidth="0.9" strokeDasharray="3 2" />

          {/* YOLOv8 Bounding Box */}
          <rect
            x="105"
            y="43"
            width="54"
            height="54"
            fill="rgba(239,68,68,0.08)"
            stroke="#ef4444"
            strokeWidth="1.4"
          />
          <rect x="105" y="29" width="66" height="14" rx="2" fill="#dc2626" />
          <text x="110" y="39" fill="#ffffff" fontSize="8.5" fontFamily="monospace">
            YOLO: GD&amp;T
          </text>

          {/* Feature Control Frame (GD&T Box) */}
          <rect
            x="220"
            y="45"
            width="104"
            height="24"
            fill="#0d1117"
            stroke="#f97316"
            strokeWidth="1.1"
          />
          <line x1="246" y1="45" x2="246" y2="69" stroke="#f97316" strokeWidth="1" />
          <line x1="286" y1="45" x2="286" y2="69" stroke="#f97316" strokeWidth="1" />
          <circle cx="233" cy="57" r="5" fill="none" stroke="#f97316" strokeWidth="1.1" />
          <text x="252" y="60" fill="#e4e4e7" fontSize="9.5" fontFamily="monospace">
            0.02
          </text>
          <text x="294" y="60" fill="#fca5a5" fontSize="9.5" fontFamily="monospace">
            A
          </text>
          <text x="220" y="88" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
            OCR + VLM AGENT
          </text>
        </svg>
      </div>
    );
  }

  // Cloud Healthcare DLP
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e0a09] via-[#0b0b10] to-[#0a1012]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(220,38,38,0.45), transparent 62%)',
        }}
      />
      <svg viewBox="0 0 360 140" className="h-full w-full p-4" aria-hidden="true">
        {/* Shield & Cloud Nodes */}
        <path
          d="M 180 24 L 222 40 V 68 C 222 92 204 108 180 118 C 156 108 138 92 138 68 V 40 L 180 24 Z"
          fill="#111118"
          stroke="#ef4444"
          strokeWidth="1.5"
        />
        <path
          d="M 180 35 L 210 47 V 67 C 210 85 197 97 180 105 C 163 97 150 85 150 67 V 47 L 180 35 Z"
          fill="rgba(239,68,68,0.1)"
          stroke="rgba(249,115,22,0.5)"
          strokeWidth="1"
        />
        {/* Medical Cross inside Shield */}
        <path
          d="M 176 56 H 184 V 64 H 192 V 72 H 184 V 80 H 176 V 72 H 168 V 64 H 176 Z"
          fill="#f4f4f5"
        />
        {/* Guarded Data Perimeter Lines */}
        <line x1="58" y1="70" x2="130" y2="70" stroke="rgba(249,115,22,0.5)" strokeDasharray="4 4" />
        <line x1="230" y1="70" x2="302" y2="70" stroke="rgba(239,68,68,0.5)" strokeDasharray="4 4" />
        <circle cx="58" cy="70" r="6" fill="#18181b" stroke="#f97316" strokeWidth="1.2" />
        <circle cx="302" cy="70" r="6" fill="#18181b" stroke="#ef4444" strokeWidth="1.2" />
        <text x="42" y="96" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
          EHR STREAM
        </text>
        <text x="266" y="96" fill="#fca5a5" fontSize="8.5" fontFamily="monospace">
          DLP GUARD
        </text>
      </svg>
    </div>
  );
}
