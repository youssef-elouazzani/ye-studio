import { useEffect, useState } from 'react';
import { Check, Copy, Heart, X } from 'lucide-react';
import { PromptItem } from '../data/prompts';
import { copyTextSafely } from './PromptCard';
import { SafeImage } from './SafeImage';

interface PromptDetailModalProps {
  prompt: PromptItem | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export function PromptDetailModal({
  prompt,
  isFavorite,
  onToggleFavorite,
  onClose,
}: PromptDetailModalProps) {
  const [copiedField, setCopiedField] = useState<'prompt' | 'negative' | 'all' | null>(null);

  useEffect(() => {
    if (!prompt) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [prompt, onClose]);

  if (!prompt) return null;

  const handleCopy = async (field: 'prompt' | 'negative' | 'all') => {
    const content =
      field === 'prompt'
        ? prompt.promptText
        : field === 'negative'
          ? prompt.negativePrompt
          : `${prompt.title} (${prompt.model} · ${prompt.ratio})\n\nPROMPT:\n${prompt.promptText}\n\nNEGATIVE PROMPT:\n${prompt.negativePrompt}\n\nSETTINGS:\n${prompt.settings.cfg} | ${prompt.settings.steps} | ${prompt.settings.motionOrShutter} | ${prompt.settings.durationOrSeed} | ${prompt.settings.filmStock}`;

    const ok = await copyTextSafely(content);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={prompt.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="surface-card relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800 winter:border-sky-300/20">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
              <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                {prompt.model}
              </span>
              <span aria-hidden="true">·</span>
              <span>{prompt.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{prompt.ratio}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{prompt.popularity} saves</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-2xl">
              {prompt.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(prompt.id)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
              aria-pressed={isFavorite}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-rose-500 bg-rose-500 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close prompt details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-100 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {prompt.image && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-800 winter:border-sky-300/20">
              <SafeImage
                src={prompt.image}
                alt={prompt.imageAlt || prompt.title}
                fallbackTitle={prompt.title}
                className="max-h-[300px] w-full object-cover"
              />
            </div>
          )}

          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 winter:text-sky-100/80">
            {prompt.summary}
          </p>

          {/* Full Prompt */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
                Full Prompt
              </h3>
              <button
                type="button"
                onClick={() => handleCopy('prompt')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 winter:text-sky-300 cursor-pointer"
              >
                {copiedField === 'prompt' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-[#0B0F17] dark:text-slate-200 winter:border-sky-300/20 winter:bg-[#071120]/80 winter:text-sky-100">
              {prompt.promptText}
            </div>
          </div>

          {/* Negative Prompt */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
                Negative Prompt
              </h3>
              <button
                type="button"
                onClick={() => handleCopy('negative')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-400 winter:text-sky-200/80 winter:hover:text-sky-200 cursor-pointer"
              >
                {copiedField === 'negative' ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Negative</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#0B0F17] dark:text-slate-400 winter:border-sky-300/20 winter:bg-[#071120]/65 winter:text-sky-200/80">
              {prompt.negativePrompt}
            </div>
          </div>

          {/* Camera & Model Settings */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
              Recommended Settings
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-[#0B0F17] winter:border-sky-300/20 winter:bg-[#071120]/65 sm:grid-cols-3">
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Lens</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.lens}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Lighting</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.lighting}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Guidance / CFG</dt>
                <dd className="mt-1 font-mono tabular-nums text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.settings.cfg}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Steps</dt>
                <dd className="mt-1 font-mono tabular-nums text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.settings.steps}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Motion / Shutter</dt>
                <dd className="mt-1 font-mono tabular-nums text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.settings.motionOrShutter}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 winter:text-sky-200/60">Color Look</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {prompt.settings.filmStock}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-800 winter:border-sky-300/20">
          <span className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/65">
            {prompt.settings.durationOrSeed}
          </span>
          <button
            type="button"
            onClick={() => handleCopy('all')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              copiedField === 'all'
                ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                : 'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:hover:bg-sky-200'
            }`}
          >
            {copiedField === 'all' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Full Recipe Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Full Recipe</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
