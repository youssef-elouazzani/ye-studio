import { FormEvent, useState } from 'react';
import { CheckCircle2, Instagram, Mail, MessageCircle } from 'lucide-react';
import { RouteKey } from './Navbar';
import { AdSenseBox } from './AdSenseBox';
import { buildWhatsAppUrl } from '../data/services';
import { WalkingCharactersStrip } from './WalkingCharactersStrip';

interface FooterProps {
  onNavigate: (route: RouteKey) => void;
  isWinter: boolean;
}

export function Footer({ onNavigate, isWinter }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(() => {
    try {
      return localStorage.getItem('ye-studio-newsletter') === 'true';
    } catch {
      return false;
    }
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    try {
      localStorage.setItem('ye-studio-newsletter', 'true');
      localStorage.setItem('ye-studio-newsletter-email', trimmed);
    } catch {
      // Ignore storage quota errors
    }
    setEmail('');
  };

  const mainLinks: { key: RouteKey; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'prompts', label: 'Prompts' },
    { key: 'blog', label: 'Blog' },
    { key: 'showcase', label: 'Showcase' },
    { key: 'services', label: 'Services' },
  ];

  const studioLinks: { key: RouteKey; label: string }[] = [
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'terms', label: 'Terms' },
  ];

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-100/80 dark:border-slate-800/80 dark:bg-[#090D14] winter:border-sky-300/20 winter:bg-[#071120]/85 winter:backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Footer Ad Space */}
        <div className="mb-10">
          <AdSenseBox format="footer" slotLabel="Footer Responsive Banner" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand + Socials */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors cursor-pointer"
            >
              YE Studio
            </button>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/70">
              Cinematic AI video and photography prompts, field-tested tutorials, and bespoke
              creative direction by Youssef El Ouazzani.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
              <a
                href="https://instagram.com/ysf0e"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@ysf0e</span>
              </a>
              <a
                href={buildWhatsAppUrl('Hello Youssef, I found YE Studio and wanted to connect.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-emerald-600 dark:hover:text-emerald-400 winter:hover:text-sky-300 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 font-medium hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </button>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <nav aria-label="Footer Explore">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
                Explore
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/70">
                {mainLinks.map((link) => (
                  <li key={link.key}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.key)}
                      className="hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer Studio">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
                Studio &amp; Legal
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/70">
                {studioLinks.map((link) => (
                  <li key={link.key}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.key)}
                      className="hover:text-amber-700 dark:hover:text-amber-400 winter:hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Newsletter in Footer */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-100">
              Weekly Prompt Newsletter
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/70">
              Three tested prompts and camera lighting breakdowns delivered every Thursday.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300 winter:border-sky-300/35 winter:bg-sky-300/10 winter:text-sky-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Subscribed — check your inbox Thursday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@studio.com"
                    className="min-h-[42px] min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50 winter:placeholder:text-sky-200/45 winter:focus:border-sky-300"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-amber-600 px-4 text-xs font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:hover:bg-sky-200 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </div>
                {error && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Thin light blue animated walking characters strip at very bottom of footer */}
      <div className="relative w-full overflow-hidden">
        <WalkingCharactersStrip isWinter={isWinter} />
        <div className="pointer-events-none absolute inset-x-0 top-1.5 z-10 mx-auto flex max-w-6xl items-center justify-between px-4 text-[11px] font-medium text-slate-900/80 dark:text-sky-50/90 winter:text-slate-900/85 sm:px-6 lg:px-8">
          <span>© 2026 YE Studio by Youssef El Ouazzani.</span>
          <span className="hidden sm:inline">Instagram: @ysf0e · +212 660646391</span>
        </div>
      </div>
    </footer>
  );
}
