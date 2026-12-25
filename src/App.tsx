import { useEffect, useRef, useState } from 'react';
import { Navbar, RouteKey } from './components/Navbar';
import { Footer } from './components/Footer';
import { SnowCanvas } from './components/SnowCanvas';
import { PromptDetailModal } from './components/PromptDetailModal';
import { FloatingActions } from './components/FloatingActions';
import { PageSkeleton } from './components/PageSkeleton';
import { AdSenseBox } from './components/AdSenseBox';
import { HomePage } from './pages/HomePage';
import { PromptVaultPage } from './pages/PromptVaultPage';
import { BlogPage } from './pages/BlogPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage, PrivacyPage, TermsPage } from './pages/LegalPages';
import { PromptItem } from './data/prompts';
import { BLOG_POSTS } from './data/blogPosts';
import { applySeoMeta } from './utils/seo';

interface RouteState {
  route: RouteKey;
  articleSlug: string | null;
}

const VALID_ROUTES: RouteKey[] = [
  'home',
  'prompts',
  'blog',
  'showcase',
  'services',
  'about',
  'contact',
  'privacy',
  'terms',
];

const FAVORITES_KEY = 'ye-studio-favorites';

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home', articleSlug: null };
  const [segment, sub] = raw.split('/');
  if (segment === 'blog') {
    return { route: 'blog', articleSlug: sub || null };
  }
  if (VALID_ROUTES.includes(segment as RouteKey)) {
    return { route: segment as RouteKey, articleSlug: null };
  }
  return { route: 'home', articleSlug: null };
}

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [navState, setNavState] = useState<RouteState>(parseHash);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activePrompt, setActivePrompt] = useState<PromptItem | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ye-studio-theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [isWinter, setIsWinter] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ye-studio-winter-mode') === 'true';
    } catch {
      return false;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(loadFavorites);

  useEffect(() => {
    const root = document.documentElement;
    if (isWinter) {
      root.classList.add('dark', 'winter');
    } else {
      root.classList.remove('winter');
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }

    try {
      localStorage.setItem('ye-studio-winter-mode', isWinter ? 'true' : 'false');
      localStorage.setItem('ye-studio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark, isWinter]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    const { route, articleSlug } = navState;
    if (route === 'blog' && articleSlug) {
      const article = BLOG_POSTS.find((p) => p.slug === articleSlug);
      if (article) {
        applySeoMeta({
          title: `${article.title} – YE Studio Blog`,
          description: article.excerpt,
          type: 'article',
          pathHash: `#/blog/${article.slug}`,
          schema: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            author: { '@type': 'Person', name: article.author },
            publisher: { '@type': 'Organization', name: 'YE Studio' },
            datePublished: article.publishedDate,
          },
        });
        return;
      }
    }

    const seoMap: Record<RouteKey, { title: string; description: string; pathHash: string }> = {
      home: {
        title: 'YE Studio – Cinematic AI Prompts & Tutorials',
        description:
          '3D cinematic AI video and photography prompts, Seedance guides, model reviews, and creative services by Youssef El Ouazzani.',
        pathHash: '#/',
      },
      prompts: {
        title: 'Prompt Vault – 12 Tested AI Prompts | YE Studio',
        description:
          'Search and filter cinematic Seedance, Nano Banana, and Picsart AI prompts with negative prompts, camera settings, and one-click copy.',
        pathHash: '#/prompts',
      },
      blog: {
        title: 'Blog – AI Video Guides & Model Reviews | YE Studio',
        description:
          'Read in-depth tutorials on Seedance prompt craft, Nano Banana vs Picsart AI comparisons, and 10-minute viral Reels hooks.',
        pathHash: '#/blog',
      },
      showcase: {
        title: 'Video Showcase – Cinematic AI Reels | YE Studio',
        description:
          'Watch interactive AI video reels, macro studies, and commercial lighting plates with full lightbox playback and linked prompts.',
        pathHash: '#/showcase',
      },
      services: {
        title: 'Services – AI Video, Photography & Reels | YE Studio',
        description:
          'Book custom AI video production, studio-grade AI photography, or viral Reels hook sprints directly with Youssef El Ouazzani.',
        pathHash: '#/services',
      },
      about: {
        title: 'About Youssef El Ouazzani | YE Studio',
        description:
          'Learn how YE Studio blends classic cinematography rules with modern AI video and image workflows.',
        pathHash: '#/about',
      },
      contact: {
        title: 'Contact & Submit a Prompt | YE Studio',
        description:
          'Submit your best cinematic AI prompt for review or contact Youssef El Ouazzani for commercial production inquiries.',
        pathHash: '#/contact',
      },
      privacy: {
        title: 'Privacy Policy | YE Studio',
        description:
          'Read the YE Studio Privacy Policy covering browser storage, cookies, and Google AdSense advertising disclosures.',
        pathHash: '#/privacy',
      },
      terms: {
        title: 'Terms of Service | YE Studio',
        description:
          'Review prompt usage rights, editorial disclosures, service scopes, and terms of service for YE Studio.',
        pathHash: '#/terms',
      },
    };

    const meta = seoMap[route];
    applySeoMeta({
      ...meta,
      type: 'website',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'YE Studio',
        description: meta.description,
      },
    });
  }, [navState]);

  useEffect(() => {
    const onHashChange = () => {
      setNavState(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const navigate = (route: RouteKey, articleSlug: string | null = null) => {
    const sameTarget = navState.route === route && navState.articleSlug === articleSlug;
    const targetHash =
      route === 'home'
        ? '#/'
        : route === 'blog' && articleSlug
          ? `#/blog/${articleSlug}`
          : `#/${route}`;

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    if (!sameTarget) {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setIsTransitioning(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      transitionTimerRef.current = window.setTimeout(() => {
        setNavState({ route, articleSlug });
        setIsTransitioning(false);
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const viewKey = `${navState.route}-${navState.articleSlug ?? 'index'}`;

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#06090f] dark:text-slate-100 winter:bg-[#0a1628] winter:text-sky-50 transition-colors duration-300">
      {/* Falling snow canvas stays on top of everything without blocking clicks */}
      <SnowCanvas active={isWinter} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeRoute={navState.route}
          onNavigate={(r) => navigate(r, null)}
          isDark={isDark}
          isWinter={isWinter}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onToggleWinter={() => setIsWinter((prev) => !prev)}
        />

        {/* Keep Header Ad Space on inner content pages so Home opens straight into the full-screen 3D cinema hero */}
        {navState.route !== 'home' && (
          <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
            <AdSenseBox format="header" slotLabel="Header Responsive Ad Banner" />
          </div>
        )}

        <main className="flex-1">
          {isTransitioning ? (
            <PageSkeleton />
          ) : (
            <div key={viewKey} className="animate-page-in">
              {navState.route === 'home' && (
                <HomePage
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  onOpenPromptDetail={(p) => setActivePrompt(p)}
                  onNavigate={(r) => navigate(r, null)}
                  onOpenArticle={(slug) => navigate('blog', slug)}
                />
              )}
              {navState.route === 'prompts' && (
                <PromptVaultPage
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  onOpenPromptDetail={(p) => setActivePrompt(p)}
                />
              )}
              {navState.route === 'blog' && (
                <BlogPage
                  selectedSlug={navState.articleSlug}
                  onSelectArticle={(slug) => navigate('blog', slug)}
                />
              )}
              {navState.route === 'showcase' && (
                <ShowcasePage onOpenPromptDetail={(p) => setActivePrompt(p)} />
              )}
              {navState.route === 'services' && (
                <ServicesPage onNavigate={(r) => navigate(r, null)} />
              )}
              {navState.route === 'contact' && <ContactPage />}
              {navState.route === 'about' && (
                <AboutPage onNavigate={(r) => navigate(r, null)} />
              )}
              {navState.route === 'privacy' && <PrivacyPage />}
              {navState.route === 'terms' && <TermsPage />}
            </div>
          )}
        </main>

        <Footer onNavigate={(r) => navigate(r, null)} isWinter={isWinter} />
      </div>

      <PromptDetailModal
        prompt={activePrompt}
        isFavorite={activePrompt ? favorites.includes(activePrompt.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setActivePrompt(null)}
      />

      <FloatingActions />
    </div>
  );
}
