interface WalkingCharactersStripProps {
  isWinter: boolean;
}

function CharacterSvg({
  size = 24,
  isWinter,
  hatColor = '#e0f2fe',
  className = '',
  delay = '0s',
}: {
  size?: number;
  isWinter: boolean;
  hatColor?: string;
  className?: string;
  delay?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      className={`char-bob overflow-visible ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Ground shadow */}
      <ellipse cx="12" cy="28.2" rx="6.5" ry="1.6" fill="rgba(15, 23, 42, 0.25)" />

      {/* Back leg */}
      <g className="leg-swing-b" style={{ transformOrigin: '10px 21px', animationDelay: delay }}>
        <rect x="8.5" y="21" width="3" height="6.2" rx="1.4" fill="currentColor" />
      </g>
      {/* Front leg */}
      <g className="leg-swing-a" style={{ transformOrigin: '14px 21px', animationDelay: delay }}>
        <rect x="12.5" y="21" width="3" height="6.2" rx="1.4" fill="currentColor" />
      </g>

      {/* Cute rounded pixel-silhouette body */}
      <rect x="7" y="12.5" width="10" height="9.5" rx="4" fill="currentColor" />

      {/* Tiny arm swinging */}
      <rect
        x="15.5"
        y="14"
        width="2.6"
        height="5.5"
        rx="1.3"
        fill="currentColor"
        className="leg-swing-b"
        style={{ transformOrigin: '16.8px 14.5px', animationDelay: delay }}
      />

      {/* Cute round head */}
      <circle cx="12" cy="8.5" r="5" fill="currentColor" />

      {/* Tiny scarf in Winter Mode */}
      {isWinter && (
        <>
          <rect x="7.5" y="12.2" width="9" height="2.4" rx="1.2" fill={hatColor} />
          <rect x="6.2" y="13.5" width="2.4" height="4.2" rx="1" fill={hatColor} />
        </>
      )}

      {/* Tiny winter beanie hat with pom-pom in Winter Mode */}
      {isWinter && (
        <g>
          <path
            d="M7 7.8C7 4.4 9.2 2.4 12 2.4C14.8 2.4 17 4.4 17 7.8H7Z"
            fill={hatColor}
          />
          <rect x="6.4" y="6.8" width="11.2" height="2.2" rx="1.1" fill="#ffffff" />
          <circle cx="12" cy="1.8" r="1.7" fill="#ffffff" />
        </g>
      )}
    </svg>
  );
}

function CartPuller({ isWinter }: { isWinter: boolean }) {
  return (
    <div className="relative flex items-end gap-0.5" aria-hidden="true">
      {/* Small cute cart trailing behind */}
      <svg
        width="30"
        height="24"
        viewBox="0 0 30 24"
        fill="none"
        className="overflow-visible -mr-1.5"
      >
        {/* Cart shadow */}
        <ellipse cx="14" cy="22.4" rx="11" ry="1.6" fill="rgba(15, 23, 42, 0.24)" />
        {/* Handle connecting toward walker */}
        <line
          x1="21"
          y1="14"
          x2="31"
          y2="11"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Tiny cargo box / snow mound inside cart */}
        {isWinter ? (
          <path
            d="M6 10.5C7 7.5 11.5 6.8 14 8.2C16.5 6.5 20.5 7.5 21.5 10.5Z"
            fill="#f8fafc"
          />
        ) : (
          <rect x="7" y="7" width="8" height="5" rx="1" fill="currentColor" opacity="0.72" />
        )}
        <rect x="14.5" y="8" width="5.5" height="4" rx="1" fill="currentColor" opacity="0.88" />
        {/* Cart body */}
        <rect x="4" y="10.5" width="18" height="8" rx="2" fill="currentColor" />
        {/* Wheels */}
        <circle cx="8.5" cy="19.8" r="2.6" fill="currentColor" />
        <circle cx="8.5" cy="19.8" r="1" fill="#bae6fd" />
        <circle cx="17.5" cy="19.8" r="2.6" fill="currentColor" />
        <circle cx="17.5" cy="19.8" r="1" fill="#bae6fd" />
      </svg>

      {/* Character pulling the cart */}
      <CharacterSvg size={24} isWinter={isWinter} hatColor="#38bdf8" delay="0.1s" />
    </div>
  );
}

export function WalkingCharactersStrip({ isWinter }: WalkingCharactersStripProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-14 w-full overflow-hidden border-t transition-colors duration-300 ${
        isWinter
          ? 'border-sky-300/45 bg-gradient-to-b from-sky-200/90 via-sky-100/90 to-white text-slate-800'
          : 'border-sky-300/40 bg-gradient-to-b from-sky-200/85 to-sky-300/75 text-slate-800 dark:border-sky-400/25 dark:from-sky-900/55 dark:to-sky-950/75 dark:text-sky-100/90'
      }`}
    >
      {/* Subtle ground line / soft snow bank */}
      {isWinter ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-white via-sky-50 to-transparent"
        >
          <svg
            className="h-3 w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1200 20"
            fill="none"
          >
            <path
              d="M0 14 Q90 4 180 12 T360 11 T540 13 T720 10 T900 13 T1080 11 T1200 14 V20 H0 Z"
              fill="#f8fafc"
              opacity="0.92"
            />
          </svg>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2 bg-sky-950/12 dark:bg-sky-200/10"
        />
      )}

      {/* 1. Solo walker (Left → Right) — always visible including mobile */}
      <div className="walker-ltr-slow absolute bottom-1.5 left-0">
        <CharacterSvg size={22} isWinter={isWinter} hatColor="#0ea5e9" delay="0s" />
      </div>

      {/* 2. Character pulling small cart (Left → Right) — always visible including mobile */}
      <div className="walker-ltr-cart absolute bottom-1.5 left-0">
        <CartPuller isWinter={isWinter} />
      </div>

      {/* 3. Cute pair walking right → left — always visible including mobile */}
      <div className="walker-rtl-med absolute bottom-1.5 left-0 flex items-end gap-1.5">
        <div className="-scale-x-100 flex items-end gap-1.5">
          <CharacterSvg size={21} isWinter={isWinter} hatColor="#f43f5e" delay="0.2s" />
          <CharacterSvg size={18} isWinter={isWinter} hatColor="#0284c7" delay="0.45s" />
        </div>
      </div>

      {/* 4. Desktop/tablet extra small group (Left → Right) */}
      <div className="walker-ltr-group absolute bottom-1.5 left-0 hidden sm:flex items-end gap-1.5">
        <CharacterSvg size={22} isWinter={isWinter} hatColor="#0284c7" delay="0.1s" />
        <CharacterSvg size={19} isWinter={isWinter} hatColor="#f59e0b" delay="0.35s" />
        <CharacterSvg size={16} isWinter={isWinter} hatColor="#38bdf8" delay="0.55s" />
      </div>

      {/* 5. Desktop/tablet solo brisk walker (Right → Left) */}
      <div className="walker-rtl-fast absolute bottom-1.5 left-0 hidden sm:block">
        <div className="-scale-x-100">
          <CharacterSvg size={20} isWinter={isWinter} hatColor="#6366f1" delay="0.15s" />
        </div>
      </div>

      {/* 6. Large screen solo strollers (Left → Right) */}
      <div className="walker-ltr-extra absolute bottom-1.5 left-0 hidden lg:flex items-end gap-2">
        <CharacterSvg size={23} isWinter={isWinter} hatColor="#0ea5e9" delay="0.3s" />
        <CharacterSvg size={20} isWinter={isWinter} hatColor="#38bdf8" delay="0.05s" />
      </div>
    </div>
  );
}
