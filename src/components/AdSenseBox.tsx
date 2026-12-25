interface AdSenseBoxProps {
  format?: 'header' | 'horizontal' | 'rectangle' | 'footer';
  slotLabel?: string;
}

export function AdSenseBox({ format = 'horizontal', slotLabel = 'Display Ad' }: AdSenseBoxProps) {
  const heightClass =
    format === 'rectangle'
      ? 'min-h-[250px] px-5 py-6'
      : format === 'header'
        ? 'min-h-[64px] px-4 py-3'
        : format === 'footer'
          ? 'min-h-[90px] px-5 py-4'
          : 'min-h-[108px] px-6 py-5';

  return (
    <aside
      aria-label="Ad Space placeholder"
      className={`flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 text-center dark:border-slate-700/90 dark:bg-slate-900/45 winter:border-sky-300/25 winter:bg-[#0f213b]/45 winter:backdrop-blur-sm ${heightClass}`}
    >
      <span className="text-[11px] font-medium tracking-wider text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
        Ad Space
      </span>
      <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300 winter:text-sky-100/80">
        {slotLabel}
      </p>
    </aside>
  );
}
