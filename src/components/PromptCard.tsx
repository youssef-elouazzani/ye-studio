import { useState } from 'react';
import { Check, Copy, Expand, Heart } from 'lucide-react';
import { PromptItem } from '../data/prompts';
import { SafeImage } from './SafeImage';
import { TiltCard3D } from './TiltCard3D';

interface PromptCardProps {
  prompt: PromptItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (prompt: PromptItem) => void;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PromptCard({
  prompt,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (event: React.MouseEvent) => {
    event.stopPropagation();
    const ok = await copyTextSafely(prompt.promptText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFavorite = (event: React.MouseEvent) => {
    event.stopPropagation();
    onToggleFavorite(prompt.id);
  };

  return (
    <TiltCard3D className="h-full rounded-xl">
      <article className="surface-card group flex h-full flex-col overflow-hidden rounded-xl border hover:border-amber-500/70 hover:shadow-[0_18px_45px_-18px_rgba(245,158,11,0.38)] dark:hover:border-amber-400/70 winter:hover:border-sky-300/65 winter:hover:shadow-[0_18px_45px_-18px_rgba(125,211,252,0.35)]">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenDetail(prompt)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDetail(prompt);
            }
          }}
          aria-label={`View full details for ${prompt.title}`}
          className="relative overflow-hidden bg-slate-900 cursor-pointer"
        >
          <SafeImage
            src={prompt.image || '/src/assets/images/hero_cinema_street_1798179047471.jpg'}
            alt={prompt.imageAlt || prompt.title}
            fallbackTitle={prompt.title}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-70"
          />
          <span className="absolute bottom-2.5 left-3 font-mono text-[11px] tabular-nums text-amber-200/95 winter:text-sky-200">
            {prompt.lens} · {prompt.ratio}
          </span>

          <button
            type="button"
            onClick={handleFavorite}
            aria-label={isFavorite ? `Remove ${prompt.title} from favorites` : `Save ${prompt.title} to favorites`}
            aria-pressed={isFavorite}
            className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg backdrop-blur-md transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-rose-500 text-white'
                : 'bg-black/55 text-white hover:bg-black/80'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
            <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
              {prompt.model}
            </span>
            <span aria-hidden="true">·</span>
            <span>{prompt.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{prompt.popularity} saves</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDetail(prompt)}
            className="mt-2 text-left font-display text-lg font-semibold leading-snug tracking-tight text-slate-900 hover:text-amber-700 dark:text-slate-100 dark:hover:text-amber-400 winter:text-sky-50 winter:hover:text-sky-300 transition-colors cursor-pointer"
          >
            {prompt.title}
          </button>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
            {prompt.summary}
          </p>

          <div className="mt-4 rounded-lg bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-700 dark:bg-[#080D16] dark:text-slate-300 winter:bg-[#071120]/70 winter:text-sky-100/85">
            <p className="line-clamp-3">{prompt.promptText}</p>
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <button
              type="button"
              onClick={() => onOpenDetail(prompt)}
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-400 winter:text-sky-200/80 winter:hover:text-sky-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Recipe</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:hover:bg-sky-200'
              }`}
            >
              {copied ? (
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
        </div>
      </article>
    </TiltCard3D>
  );
}
