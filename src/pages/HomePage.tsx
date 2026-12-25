import { useState, FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Play,
} from 'lucide-react';
import { PROMPTS_DATA, PromptItem } from '../data/prompts';
import { BLOG_POSTS } from '../data/blogPosts';
import { SHOWCASE_ITEMS, TESTIMONIALS } from '../data/showcase';
import { SERVICE_PACKAGES, buildWhatsAppUrl } from '../data/services';
import { PromptCard, copyTextSafely } from '../components/PromptCard';
import { SafeImage } from '../components/SafeImage';
import { RouteKey } from '../components/Navbar';
import { CinematicMotionBackdrop } from '../components/CinematicMotionBackdrop';
import { TiltCard3D } from '../components/TiltCard3D';
import { CinemaMarquee } from '../components/CinemaMarquee';
import { AnimatedCounter, ScrollReveal } from '../components/ScrollReveal';
import { VideoShowcasePlayer } from '../components/VideoShowcasePlayer';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenPromptDetail: (prompt: PromptItem) => void;
  onNavigate: (route: RouteKey) => void;
  onOpenArticle: (slug: string) => void;
}

export function HomePage({
  favorites,
  onToggleFavorite,
  onOpenPromptDetail,
  onNavigate,
  onOpenArticle,
}: HomePageProps) {
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });
  const [featuredReelId, setFeaturedReelId] = useState(SHOWCASE_ITEMS[0].id);
  const [reelCopied, setReelCopied] = useState(false);

  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(() => {
    try {
      return localStorage.getItem('ye-studio-newsletter') === 'true';
    } catch {
      return false;
    }
  });

  const featuredPrompts = PROMPTS_DATA.filter((p) => p.featured).slice(0, 6);
  const activeReel =
    SHOWCASE_ITEMS.find((item) => item.id === featuredReelId) ?? SHOWCASE_ITEMS[0];

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setHeroMouse({ x: nx, y: ny });
  };

  const handleCopyReelPrompt = async () => {
    const linked = PROMPTS_DATA.find((p) => p.id === activeReel.linkedPromptId);
    if (!linked) return;
    const ok = await copyTextSafely(linked.promptText);
    if (ok) {
      setReelCopied(true);
      window.setTimeout(() => setReelCopied(false), 2000);
    }
  };

  const handleOpenReelRecipe = () => {
    const linked = PROMPTS_DATA.find((p) => p.id === activeReel.linkedPromptId);
    if (linked) onOpenPromptDetail(linked);
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    try {
      localStorage.setItem('ye-studio-newsletter', 'true');
      localStorage.setItem('ye-studio-newsletter-email', trimmed);
    } catch {
      // Ignore storage quota errors
    }
    setEmail('');
  };

  return (
    <div>
      {/* 1. FULL-SCREEN 3D CINEMATIC HERO */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroMouse({ x: 0, y: 0 })}
        className="perspective-1200 relative flex min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden bg-black px-4 py-16 sm:px-6 lg:px-8"
      >
        {/* Autoplay, muted, looping cinematic rain alley backdrop */}
        <div
          style={{
            transform: `translate3d(${(heroMouse.x * -18).toFixed(1)}px, ${(heroMouse.y * -14).toFixed(1)}px, 0) scale(1.06)`,
            transition: 'transform 220ms ease-out',
          }}
          className="absolute inset-0 will-change-transform"
        >
          <CinematicMotionBackdrop
            image="/src/assets/images/hero_cinema_street_1798179047471.jpg"
            alt="Rain-slicked moody cobblestone alley at night under warm amber tungsten lamps"
            effect="rain"
            cameraMotion="dolly"
            playing={true}
            className="h-full w-full"
          />
        </div>

        {/* Rich dark gradient vignette overlay so typography pops */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#06090f] winter:to-[#0a1628]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.14)_0%,transparent_65%)] winter:bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.18)_0%,transparent_65%)]"
        />

        {/* Two Floating 3D Glass Side Cards (Desktop) */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto hidden max-w-[1440px] -translate-y-1/2 justify-between px-6 xl:flex">
          {/* Left Floating 3D Glass Card */}
          <div
            className="animate-float-slow pointer-events-auto"
            style={{
              transform: `perspective(1000px) rotateY(${(14 + heroMouse.x * 16).toFixed(1)}deg) rotateX(${(-heroMouse.y * 12).toFixed(1)}deg)`,
              transition: 'transform 180ms ease-out',
            }}
          >
            <button
              type="button"
              onClick={() => onOpenPromptDetail(PROMPTS_DATA[1])}
              className="w-56 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/60 p-2.5 text-left backdrop-blur-xl shadow-2xl hover:border-amber-400/60 winter:border-sky-300/30 winter:bg-[#0f213b]/55 cursor-pointer transition-colors"
            >
              <SafeImage
                src={PROMPTS_DATA[1].image || ''}
                alt={PROMPTS_DATA[1].title}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <div className="px-1 pt-2.5 pb-1">
                <p className="font-mono text-[10px] text-amber-300 winter:text-sky-300">
                  Seedance · 4:5
                </p>
                <p className="mt-0.5 truncate font-display text-xs font-semibold text-white">
                  {PROMPTS_DATA[1].title}
                </p>
              </div>
            </button>
          </div>

          {/* Right Floating 3D Glass Card */}
          <div
            className="animate-float-delayed pointer-events-auto"
            style={{
              transform: `perspective(1000px) rotateY(${(-14 + heroMouse.x * 16).toFixed(1)}deg) rotateX(${(-heroMouse.y * 12).toFixed(1)}deg)`,
              transition: 'transform 180ms ease-out',
            }}
          >
            <button
              type="button"
              onClick={() => onOpenPromptDetail(PROMPTS_DATA[7])}
              className="w-56 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/60 p-2.5 text-left backdrop-blur-xl shadow-2xl hover:border-amber-400/60 winter:border-sky-300/30 winter:bg-[#0f213b]/55 cursor-pointer transition-colors"
            >
              <SafeImage
                src={PROMPTS_DATA[7].image || ''}
                alt={PROMPTS_DATA[7].title}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <div className="px-1 pt-2.5 pb-1">
                <p className="font-mono text-[10px] text-amber-300 winter:text-sky-300">
                  Picsart AI · Macro 1:1
                </p>
                <p className="mt-0.5 truncate font-display text-xs font-semibold text-white">
                  {PROMPTS_DATA[7].title}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Center 3D Headline & CTAs */}
        <div
          style={{
            transform: `perspective(1200px) rotateX(${(-heroMouse.y * 6).toFixed(2)}deg) rotateY(${(heroMouse.x * 6).toFixed(2)}deg)`,
            transition: 'transform 180ms ease-out',
          }}
          className="relative z-10 mx-auto max-w-3xl text-center will-change-transform"
        >
          <p className="text-sm font-medium tracking-wide text-amber-300 winter:text-sky-300">
            YE Studio · Curated by Youssef El Ouazzani
          </p>

          <h1 className="hero-3d-title mt-5 font-display text-[clamp(2.6rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-white">
            Cinematic AI Prompts That Look Real, Not Generated
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            Production-tested camera language, negative prompts, and 35mm lighting studies crafted
            for Seedance, Nano Banana, and Picsart AI.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('prompts')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-amber-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:shadow-sky-300/25 winter:hover:bg-sky-200 transition-colors cursor-pointer"
            >
              <span>Explore Prompt Vault</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('showcase')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 winter:border-sky-300/40 winter:bg-[#0f213b]/55 transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Watch Video Showcase</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#home-marquee"
          className="animate-scroll-cue absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium tracking-wider text-slate-200/80 hover:text-amber-300 winter:hover:text-sky-300 transition-colors"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>

      {/* 2. INFINITE MARQUEE STRIP */}
      <div id="home-marquee">
        <CinemaMarquee />
      </div>

      {/* 3. ANIMATED STATS STRIP */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="surface-card grid grid-cols-2 gap-6 rounded-2xl border px-6 py-8 sm:grid-cols-4 sm:px-10">
            <div>
              <div className="font-display text-3xl font-bold text-amber-600 dark:text-amber-400 winter:text-sky-300 sm:text-4xl">
                <AnimatedCounter target={12} />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                Tested Cinema Prompts
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
                <AnimatedCounter target={3} />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                Core AI Models
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
                <AnimatedCounter target={6} />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                Production Categories
              </div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
                <AnimatedCounter target={3} />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                600+ Word Field Guides
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. FEATURED VIDEO SECTION WITH BIG PLAYER */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                Featured Reel
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-3xl">
                Interactive Motion Preview
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('showcase')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 winter:text-sky-300 cursor-pointer"
            >
              <span>Open full video gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <VideoShowcasePlayer
                item={activeReel}
                autoPlay={true}
                onCopyPrompt={handleCopyReelPrompt}
                copied={reelCopied}
                onOpenRecipe={handleOpenReelRecipe}
              />
            </div>

            <div className="flex flex-col gap-3 lg:col-span-3">
              {SHOWCASE_ITEMS.slice(0, 3).map((reel) => {
                const selected = reel.id === activeReel.id;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setFeaturedReelId(reel.id)}
                    className={`surface-card group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-amber-500 ring-1 ring-amber-500/40 winter:border-sky-300 winter:ring-sky-300/40'
                        : 'hover:border-amber-500/50 winter:hover:border-sky-300/50'
                    }`}
                  >
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                      <SafeImage
                        src={reel.image}
                        alt={reel.alt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white">
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                        {reel.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                        {reel.model} · {reel.durationLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. 3D FEATURED PROMPT CARDS */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                Prompt Vault
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-3xl">
                Featured Prompts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('prompts')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 winter:text-sky-300 cursor-pointer"
            >
              <span>Browse all 12 prompts</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPrompts.map((prompt, idx) => (
            <ScrollReveal key={prompt.id} delayMs={idx * 60}>
              <PromptCard
                prompt={prompt}
                isFavorite={favorites.includes(prompt.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={onOpenPromptDetail}
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. BLOG CARDS WITH REAL COVER IMAGES */}
      <section className="border-t border-slate-200 py-14 dark:border-slate-800/80 winter:border-sky-300/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                  Editorial Journal
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-3xl">
                  Latest Guides &amp; Reviews
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-400 winter:text-sky-300 cursor-pointer"
              >
                <span>Read all articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <ScrollReveal key={post.slug} delayMs={idx * 70}>
                <TiltCard3D className="h-full rounded-xl" maxTilt={5}>
                  <article className="surface-card group flex h-full flex-col overflow-hidden rounded-xl border hover:border-amber-500/60 winter:hover:border-sky-300/55">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(post.slug)}
                      className="flex h-full flex-col text-left cursor-pointer"
                    >
                      <div className="overflow-hidden bg-slate-900">
                        <SafeImage
                          src={post.coverImage}
                          alt={post.coverAlt}
                          fallbackTitle={post.title}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
                          <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readingTime}</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400 winter:text-sky-50 winter:group-hover:text-sky-300">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                          {post.excerpt}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-4 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/60">
                          <span>{post.author}</span>
                          <span>{post.publishedDate}</span>
                        </div>
                      </div>
                    </button>
                  </article>
                </TiltCard3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICES PRICING PREVIEW */}
      <section className="relative overflow-hidden border-t border-slate-200 py-16 dark:border-slate-800/80 winter:border-sky-300/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                Services
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-3xl">
                Studio Production Packages
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                Custom AI video sequences, commercial macro photography, and vertical Reels hook sprints.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PACKAGES.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delayMs={idx * 70}>
                <TiltCard3D className="h-full rounded-2xl" maxTilt={4}>
                  <div
                    className={`surface-card flex h-full flex-col rounded-2xl border p-6 ${
                      pkg.recommended
                        ? 'ring-1 ring-amber-500/50 winter:ring-sky-300/55'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                        {pkg.name}
                      </h3>
                      {pkg.recommended && (
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 winter:text-sky-300">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                      {pkg.tagline}
                    </p>
                    <div className="mt-5 flex items-baseline gap-2 border-y border-slate-200 py-4 dark:border-slate-800 winter:border-sky-300/20">
                      <span className="font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100 winter:text-sky-50">
                        {pkg.price}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                        {pkg.billingNote}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2 text-xs text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
                      {pkg.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400 winter:text-sky-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <a
                        href={buildWhatsAppUrl(pkg.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Book via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="border-t border-slate-200 py-14 dark:border-slate-800/80 winter:border-sky-300/20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-xl">
              <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                Client Feedback
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-3xl">
                Trusted by Directors &amp; Creators
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 70}>
                <figure className="surface-card flex h-full flex-col rounded-2xl border p-6">
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                    {item.outcome}
                  </p>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800 winter:border-sky-300/15">
                    <div className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                      {item.role} · {item.organization}
                    </div>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER CALLOUT */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="surface-card rounded-2xl border px-6 py-10 sm:px-10 md:flex md:items-center md:justify-between md:gap-10">
            <div className="max-w-lg">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50">
                Weekly Prompt Notes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                Get three tested cinematic prompts, lighting breakdowns, and Seedance or Nano Banana
                workflow notes every Thursday.
              </p>
            </div>

            <div className="mt-6 w-full max-w-md md:mt-0">
              {subscribed ? (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300 winter:border-sky-300/35 winter:bg-sky-300/10 winter:text-sky-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">You are subscribed to YE Studio notes.</p>
                    <p className="mt-1 text-xs opacity-90">
                      Watch your inbox on Thursday for the next batch of prompts.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate>
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      id="home-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="you@studio.com"
                      className="min-h-[44px] flex-1 rounded-lg border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
