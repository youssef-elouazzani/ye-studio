import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { SHOWCASE_ITEMS, ShowcaseItem } from '../data/showcase';
import { PROMPTS_DATA, PromptItem } from '../data/prompts';
import { copyTextSafely } from '../components/PromptCard';
import { CinematicMotionBackdrop } from '../components/CinematicMotionBackdrop';
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer';
import { TiltCard3D } from '../components/TiltCard3D';

interface ShowcasePageProps {
  onOpenPromptDetail: (prompt: PromptItem) => void;
}

export function ShowcasePage({ onOpenPromptDetail }: ShowcasePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(SHOWCASE_ITEMS.map((item) => item.category)))],
    []
  );

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: ShowcaseItem | null =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, visibleItems.length]);

  const handleCopyPrompt = async (item: ShowcaseItem) => {
    const linked = PROMPTS_DATA.find((p) => p.id === item.linkedPromptId);
    if (!linked) return;
    const ok = await copyTextSafely(linked.promptText);
    if (ok) {
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleInspectRecipe = (item: ShowcaseItem) => {
    const linked = PROMPTS_DATA.find((p) => p.id === item.linkedPromptId);
    if (!linked) return;
    setActiveIndex(null);
    onOpenPromptDetail(linked);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
          Video Showcase
        </p>
        <h1 className="hero-3d-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
          Motion Reels &amp; Lighting Studies
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
          Hover any thumbnail to preview its camera motion and atmospheric light. Click to open the
          interactive lightbox video player with scrubbing, loop, and copyable prompt recipe.
        </p>
      </div>

      {/* Category filter bar */}
      <div
        role="tablist"
        aria-label="Filter showcase by category"
        className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-5 dark:border-slate-800 winter:border-sky-300/20"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(null);
              }}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628]'
                  : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800 winter:bg-[#0f213b]/70 winter:text-sky-100/80 winter:hover:bg-sky-300/15'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 3D Video Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => {
          const isHovered = hoveredId === item.id;
          return (
            <TiltCard3D key={item.id} className="rounded-2xl" maxTilt={6}>
              <button
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setActiveIndex(idx)}
                className="surface-card group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left hover:border-amber-500/70 winter:hover:border-sky-300/65 cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <CinematicMotionBackdrop
                    image={item.image}
                    alt={item.alt}
                    effect={item.effect}
                    cameraMotion={item.cameraMotion}
                    playing={isHovered}
                    className="h-full w-full"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Play button center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/95 text-slate-950 shadow-xl backdrop-blur-sm transition-all duration-200 winter:bg-sky-300/95 winter:text-[#0a1628] ${
                        isHovered ? 'scale-105 opacity-100' : 'scale-95 opacity-90'
                      }`}
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Duration & Hover preview indicator */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[11px] font-mono tabular-nums text-white">
                    <span className="rounded bg-black/65 px-2 py-0.5 backdrop-blur-sm">
                      {isHovered ? 'PREVIEWING' : item.model}
                    </span>
                    <span className="rounded bg-black/65 px-2 py-0.5 backdrop-blur-sm">
                      {item.durationLabel}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
                    <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                      {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.ratio}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.lens}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400 winter:text-sky-50 winter:group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                    {item.caption}
                  </p>
                </div>
              </button>
            </TiltCard3D>
          );
        })}
      </div>

      {/* Video Player Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="surface-card relative w-full max-w-4xl overflow-hidden rounded-2xl border p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs tabular-nums text-amber-700 dark:text-amber-400 winter:text-sky-300">
                  Reel {activeIndex + 1} / {visibleItems.length} · {activeItem.category}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-xl">
                  {activeItem.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous reel"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-100 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next reel"
                      onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-100 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close video lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-800 winter:bg-sky-300/20 winter:text-sky-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <VideoShowcasePlayer
              item={activeItem}
              autoPlay={true}
              copied={copiedId === activeItem.id}
              onCopyPrompt={() => handleCopyPrompt(activeItem)}
              onOpenRecipe={() => handleInspectRecipe(activeItem)}
            />

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 winter:text-sky-100/80">
              {activeItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
