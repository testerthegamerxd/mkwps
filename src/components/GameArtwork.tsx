import type { GameId } from '../data/games';

interface GameArtworkProps {
  gameId: GameId;
  active?: boolean;
}

export function GameArtwork({ gameId, active = false }: GameArtworkProps) {
  if (gameId === 'mkw') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#161a22]">
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          style={{
            background:
              'radial-gradient(circle at 78% 22%, rgba(225,29,72,0.52) 0%, rgba(190,18,60,0.18) 38%, transparent 66%), linear-gradient(135deg, #1a1f29 0%, #241922 54%, #11151c 100%)',
          }}
        />

        {/* Diagonal racing stripes */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mkwStripeA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#be123c" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="mkwTrack" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Subtle curved grid lines */}
          <path
            d="M-20 310 C 120 260, 260 320, 660 220"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1.5"
          />
          <path
            d="M-20 250 C 140 190, 290 250, 660 150"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.5"
          />

          {/* Bold angled livery stripe */}
          <polygon points="365,0 445,0 245,360 165,360" fill="url(#mkwStripeA)" />
          <polygon points="462,0 486,0 286,360 262,360" fill="rgba(255,255,255,0.9)" />

          {/* Sweeping Grand Prix circuit silhouette */}
          <path
            d="M74 268 C 70 185, 165 132, 232 152 C 288 168, 286 226, 352 216 C 420 206, 428 112, 514 118 C 572 122, 594 186, 558 242 C 520 302, 398 292, 316 286 C 218 278, 78 320, 74 268 Z"
            fill="none"
            stroke="rgba(15,18,23,0.75)"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M74 268 C 70 185, 165 132, 232 152 C 288 168, 286 226, 352 216 C 420 206, 428 112, 514 118 C 572 122, 594 186, 558 242 C 520 302, 398 292, 316 286 C 218 278, 78 320, 74 268 Z"
            fill="none"
            stroke="url(#mkwTrack)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="16 10"
          />

          {/* Checkered finish line marker on track */}
          <g transform="translate(212, 134) rotate(14)">
            <rect x="0" y="0" width="8" height="8" fill="#ffffff" />
            <rect x="8" y="0" width="8" height="8" fill="#11151c" />
            <rect x="0" y="8" width="8" height="8" fill="#11151c" />
            <rect x="8" y="8" width="8" height="8" fill="#ffffff" />
            <rect x="0" y="16" width="8" height="8" fill="#ffffff" />
            <rect x="8" y="16" width="8" height="8" fill="#11151c" />
          </g>

          {/* Start node */}
          <circle cx="514" cy="118" r="8" fill="#f43f5e" stroke="#ffffff" strokeWidth="3" />

          {/* Tilted number plate */}
          <g transform="translate(46, 38) skewX(-10)">
            <rect x="0" y="0" width="126" height="66" rx="8" fill="#f8fafc" />
            <rect x="5" y="5" width="116" height="56" rx="5" fill="none" stroke="#11151c" strokeWidth="2.5" />
            <text
              x="63"
              y="46"
              textAnchor="middle"
              fill="#11151c"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '36px',
                letterSpacing: '-0.03em',
              }}
            >
              WII
            </text>
          </g>
        </svg>

        {/* Bottom scrim for crisp framing */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171b22] via-[#171b22]/50 to-transparent" />

        {/* Subtle corner checker edge */}
        <div className="checker-strip absolute bottom-0 inset-x-0 h-3 opacity-80" />

        {/* Year plate bottom-right */}
        <div className="absolute bottom-4 right-5 font-mono text-sm font-semibold tabular-nums text-white/90 drop-shadow-sm">
          No. 08 · 2008
        </div>

        {active && (
          <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-rose-500/80" />
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#131823]">
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        style={{
          background:
            'radial-gradient(circle at 24% 24%, rgba(37,99,235,0.5) 0%, rgba(29,78,216,0.16) 40%, transparent 68%), radial-gradient(circle at 86% 74%, rgba(245,158,11,0.38) 0%, transparent 55%), linear-gradient(135deg, #131b2b 0%, #172136 52%, #11151c 100%)',
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mkddBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="mkddGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        {/* Twin driver parallel diagonal stripes */}
        <polygon points="340,0 404,0 204,360 140,360" fill="url(#mkddBlue)" />
        <polygon points="418,0 482,0 282,360 218,360" fill="url(#mkddGold)" />

        {/* Dual intertwined figure-eight circuit */}
        <path
          d="M116 244 C 78 190, 128 118, 210 132 C 280 144, 318 228, 392 246 C 472 266, 558 232, 556 168 C 554 108, 466 86, 404 128 C 338 172, 286 254, 216 274 C 164 288, 136 272, 116 244 Z"
          fill="none"
          stroke="rgba(15,18,23,0.75)"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M116 244 C 78 190, 128 118, 210 132 C 280 144, 318 228, 392 246 C 472 266, 558 232, 556 168 C 554 108, 466 86, 404 128 C 338 172, 286 254, 216 274 C 164 288, 136 272, 116 244 Z"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="16 10"
        />

        {/* Two driver nodes representing Double Dash */}
        <circle cx="210" cy="132" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="3" />
        <circle cx="404" cy="128" r="8" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" />

        {/* Checkered apex */}
        <g transform="translate(300, 186) rotate(-18)">
          <rect x="0" y="0" width="8" height="8" fill="#ffffff" />
          <rect x="8" y="0" width="8" height="8" fill="#11151c" />
          <rect x="0" y="8" width="8" height="8" fill="#11151c" />
          <rect x="8" y="8" width="8" height="8" fill="#ffffff" />
        </g>

        {/* Tilted twin number plate */}
        <g transform="translate(46, 38) skewX(-10)">
          <rect x="0" y="0" width="126" height="66" rx="8" fill="#fbbf24" />
          <rect x="5" y="5" width="116" height="56" rx="5" fill="none" stroke="#11151c" strokeWidth="2.5" />
          <text
            x="63"
            y="46"
            textAnchor="middle"
            fill="#11151c"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '36px',
              letterSpacing: '-0.03em',
            }}
          >
            DD
          </text>
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171b22] via-[#171b22]/50 to-transparent" />
      <div className="checker-strip absolute bottom-0 inset-x-0 h-3 opacity-80" />

      <div className="absolute bottom-4 right-5 font-mono text-sm font-semibold tabular-nums text-white/90 drop-shadow-sm">
        No. 03 · 2003
      </div>

      {active && (
        <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-amber-400/85" />
      )}
    </div>
  );
}
