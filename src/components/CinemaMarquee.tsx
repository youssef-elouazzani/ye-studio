const MARQUEE_PHRASES = [
  'SEEDANCE',
  'NANO BANANA',
  'PICSART AI',
  'CINEMATIC',
  'ANAMORPHIC 35MM',
  'REELS HOOKS',
];

export function CinemaMarquee() {
  const renderItems = (keyPrefix: string) =>
    MARQUEE_PHRASES.map((phrase, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="mx-6 inline-flex items-center gap-6 font-display text-sm font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400 winter:text-sky-200/75"
      >
        <span>{phrase}</span>
        <span
          aria-hidden="true"
          className="text-amber-500 winter:text-sky-300"
        >
          •
        </span>
      </span>
    ));

  return (
    <div
      aria-label="Featured models and cinema disciplines"
      className="relative overflow-hidden border-y border-slate-200 bg-slate-100/80 py-4 dark:border-slate-800/80 dark:bg-[#090D16] winter:border-sky-300/20 winter:bg-[#071426]/80"
    >
      <div className="animate-marquee">
        <div className="flex shrink-0 items-center">{renderItems('a')}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderItems('b')}
        </div>
      </div>
    </div>
  );
}
