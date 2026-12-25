import { useState } from 'react';
import { Menu, Moon, Snowflake, Sun, X } from 'lucide-react';

export type RouteKey =
  | 'home'
  | 'prompts'
  | 'blog'
  | 'showcase'
  | 'services'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

interface NavbarProps {
  activeRoute: RouteKey;
  onNavigate: (route: RouteKey) => void;
  isDark: boolean;
  isWinter: boolean;
  onToggleTheme: () => void;
  onToggleWinter: () => void;
}

const NAV_ITEMS: { key: RouteKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'prompts', label: 'Prompts' },
  { key: 'blog', label: 'Blog' },
  { key: 'showcase', label: 'Showcase' },
  { key: 'services', label: 'Services' },
  { key: 'contact', label: 'Contact' },
];

const MOBILE_EXTRA_ITEMS: { key: RouteKey; label: string }[] = [
  { key: 'about', label: 'About' },
  { key: 'privacy', label: 'Privacy' },
  { key: 'terms', label: 'Terms' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  isDark,
  isWinter,
  onToggleTheme,
  onToggleWinter,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RouteKey) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-slate-50/92 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B0F17]/92 winter:border-sky-300/20 winter:bg-[#0a1628]/80 transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 whitespace-nowrap shrink-0 hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors cursor-pointer"
        >
          YE Studio
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-600 dark:text-slate-400 winter:text-sky-100/75"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.key)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-slate-900 dark:text-slate-100 winter:text-sky-200'
                    : 'hover:text-slate-900 dark:hover:text-slate-100 winter:hover:text-sky-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-amber-600 dark:bg-amber-500 winter:bg-sky-300"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Winter Mode toggle + Light/Dark toggle + Mobile hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleWinter}
            aria-label={isWinter ? 'Disable Winter Mode' : 'Enable Winter Mode'}
            aria-pressed={isWinter}
            title={isWinter ? 'Disable Winter Mode (snow & icy blue)' : 'Enable Winter Mode'}
            className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isWinter
                ? 'border-sky-300/60 bg-sky-300/20 text-sky-100 hover:bg-sky-300/30'
                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400/70 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-300/60 dark:hover:text-sky-300'
            }`}
          >
            <Snowflake className={`h-4 w-4 ${isWinter ? 'text-sky-300' : ''}`} aria-hidden="true" />
            <span className="hidden sm:inline">{isWinter ? 'Winter On' : 'Winter'}</span>
          </button>

          {!isWinter && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-amber-500/60 hover:text-amber-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-amber-500/60 dark:hover:text-amber-400 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/80 winter:text-sky-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0F1521] winter:border-sky-300/20 winter:bg-[#0c1d36]/95 winter:backdrop-blur-md"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/12 text-amber-700 dark:text-amber-400 winter:bg-sky-300/15 winter:text-sky-200'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70 winter:text-sky-100/85 winter:hover:bg-sky-300/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800 winter:border-sky-300/15">
            <div className="flex flex-wrap gap-x-5 gap-y-2 px-3">
              {MOBILE_EXTRA_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  className="py-1 text-xs font-medium text-slate-500 hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-400 winter:text-sky-200/70 winter:hover:text-sky-200 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
