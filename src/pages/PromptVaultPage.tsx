import { useMemo, useState } from 'react';
import { Heart, RotateCcw, Search, X } from 'lucide-react';
import {
  PROMPTS_DATA,
  PROMPT_CATEGORIES,
  PROMPT_MODELS,
  PROMPT_RATIOS,
  PromptCategory,
  PromptItem,
  PromptModel,
  PromptRatio,
} from '../data/prompts';
import { PromptCard } from '../components/PromptCard';

interface PromptVaultPageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenPromptDetail: (prompt: PromptItem) => void;
}

type SortOption = 'newest' | 'popular';

export function PromptVaultPage({
  favorites,
  onToggleFavorite,
  onOpenPromptDetail,
}: PromptVaultPageProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'All'>('All');
  const [selectedModel, setSelectedModel] = useState<PromptModel | 'All'>('All');
  const [selectedRatio, setSelectedRatio] = useState<PromptRatio | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROMPTS_DATA.filter((item) => {
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedModel !== 'All' && item.model !== selectedModel) return false;
      if (selectedRatio !== 'All' && item.ratio !== selectedRatio) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.promptText.toLowerCase().includes(q) ||
        item.negativePrompt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.model.toLowerCase().includes(q) ||
        item.lens.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.popularity - a.popularity;
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [query, selectedCategory, selectedModel, selectedRatio, sortBy, onlyFavorites, favorites]);

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedModel !== 'All' ||
    selectedRatio !== 'All' ||
    onlyFavorites;

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedModel('All');
    setSelectedRatio('All');
    setOnlyFavorites(false);
    setSortBy('newest');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
          Prompt Vault
        </p>
        <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
          Production-Ready AI Video &amp; Image Prompts
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
          Search, filter by model or aspect ratio, sort by newest or most popular, and open any card
          to inspect its negative prompt and camera settings.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="mt-8 space-y-5 border-b border-slate-200 pb-6 dark:border-slate-800 winter:border-sky-300/20">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 winter:text-sky-200/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts by subject, lens, lighting, or model..."
              aria-label="Search prompts"
              className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0f213b]/70 winter:text-sky-50 winter:placeholder:text-sky-200/45 winter:focus:border-sky-300"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as PromptModel | 'All')}
              aria-label="Filter by AI model"
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 focus:border-amber-500 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 cursor-pointer"
            >
              <option value="All">All Models</option>
              {PROMPT_MODELS.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>

            <select
              value={selectedRatio}
              onChange={(e) => setSelectedRatio(e.target.value as PromptRatio | 'All')}
              aria-label="Filter by aspect ratio"
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm font-medium text-slate-800 focus:border-amber-500 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 cursor-pointer"
            >
              <option value="All">All Ratios</option>
              {PROMPT_RATIOS.map((ratio) => (
                <option key={ratio} value={ratio}>
                  {ratio}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort prompts"
              className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 focus:border-amber-500 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="popular">Sort: Popular</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              aria-pressed={onlyFavorites}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                onlyFavorites
                  ? 'border-rose-500 bg-rose-500 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-rose-400 hover:text-rose-600 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-current' : ''}`} aria-hidden="true" />
              <span className="tabular-nums">Saved ({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter prompts by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(['All', ...PROMPT_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(cat)}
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

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
          <span className="tabular-nums">
            Showing {filteredPrompts.length} of {PROMPTS_DATA.length} prompts
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400 winter:text-sky-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredPrompts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              isFavorite={favorites.includes(prompt.id)}
              onToggleFavorite={onToggleFavorite}
              onOpenDetail={onOpenPromptDetail}
            />
          ))}
        </div>
      ) : (
        <div className="surface-card mt-12 rounded-2xl border px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
            No matching prompts found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
            {onlyFavorites
              ? 'You have not saved any prompts matching these filters yet. Click the heart icon on any prompt card to bookmark it.'
              : 'Try clearing your search phrase or selecting a different model and aspect ratio.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-amber-600 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
