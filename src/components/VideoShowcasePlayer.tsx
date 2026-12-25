import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Expand,
  Pause,
  Play,
  Repeat,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ShowcaseItem } from '../data/showcase';
import { CinematicMotionBackdrop } from './CinematicMotionBackdrop';

interface VideoShowcasePlayerProps {
  item: ShowcaseItem;
  autoPlay?: boolean;
  aspectClass?: string;
  onCopyPrompt?: () => void;
  copied?: boolean;
  onOpenRecipe?: () => void;
}

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function VideoShowcasePlayer({
  item,
  autoPlay = true,
  aspectClass = 'aspect-video',
  onCopyPrompt,
  copied = false,
  onOpenRecipe,
}: VideoShowcasePlayerProps) {
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
  const [loop, setLoop] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setElapsed(0);
    setPlaying(autoPlay);
  }, [item.id, autoPlay]);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= item.durationSec) {
          if (loop) return 0;
          setPlaying(false);
          return item.durationSec;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [playing, loop, item.durationSec]);

  const progress = Math.min((elapsed / item.durationSec) * 100, 100);

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-black shadow-2xl winter:border-sky-300/30">
      <div
        className={`relative w-full ${aspectClass} cursor-pointer`}
        onClick={() => setPlaying((p) => !p)}
      >
        <CinematicMotionBackdrop
          image={item.image}
          alt={item.alt}
          effect={item.effect}
          cameraMotion={item.cameraMotion}
          playing={playing}
          className="h-full w-full"
        />

        {/* Top subtle label overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent p-4 sm:p-5">
          <div>
            <p className="font-mono text-[11px] tabular-nums text-amber-300 winter:text-sky-300">
              {item.model} · {item.lens} · {item.ratio}
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-white sm:text-base">
              {item.title}
            </p>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-white/80">
            {playing ? 'PLAYING' : 'PAUSED'}
          </span>
        </div>

        {/* Center play icon overlay when paused */}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-slate-950 shadow-xl transition-transform hover:scale-105 winter:bg-sky-300 winter:text-[#0a1628]">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </div>
        )}

        {/* Bottom cinema player bar */}
        <div
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pb-3.5 pt-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Scrubber bar */}
          <input
            type="range"
            min={0}
            max={item.durationSec}
            step={0.1}
            value={elapsed}
            aria-label="Seek video timeline"
            onChange={(e) => setElapsed(parseFloat(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-amber-500 winter:accent-sky-300"
          />

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-white">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                {playing ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute ambience' : 'Mute ambience'}
                title={muted ? 'Unmute' : 'Muted'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setLoop((l) => !l)}
                aria-label={loop ? 'Disable loop' : 'Enable loop'}
                aria-pressed={loop}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  loop
                    ? 'bg-amber-500/25 text-amber-300 winter:bg-sky-300/25 winter:text-sky-200'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <span className="font-mono text-[11px] tabular-nums text-white/85">
                {formatSeconds(elapsed)} / {formatSeconds(item.durationSec)}
              </span>
              <span className="sr-only">Playback progress {Math.round(progress)}%</span>
            </div>

            <div className="flex items-center gap-2">
              {onOpenRecipe && (
                <button
                  type="button"
                  onClick={onOpenRecipe}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Recipe</span>
                </button>
              )}
              {onCopyPrompt && (
                <button
                  type="button"
                  onClick={onCopyPrompt}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    copied
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-amber-500 text-slate-950 hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:hover:bg-sky-200'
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
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
