import { Check, MessageCircle } from 'lucide-react';
import { PROCESS_STEPS, SERVICE_PACKAGES, buildWhatsAppUrl } from '../data/services';
import { RouteKey } from '../components/Navbar';

interface ServicesPageProps {
  onNavigate: (route: RouteKey) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
          Creative Services
        </p>
        <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
          Custom AI Video, Photography &amp; Reels Production
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
          Transparent fixed-scope packages directed by Youssef El Ouazzani. Every project ships with
          commercial usage rights and the custom prompt notes used to build your look.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {SERVICE_PACKAGES.map((pkg) => (
          <section
            key={pkg.id}
            className={`surface-card flex flex-col rounded-2xl border p-6 sm:p-7 ${
              pkg.recommended
                ? 'ring-1 ring-amber-500/50 dark:ring-amber-400/50 winter:ring-sky-300/60'
                : ''
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                {pkg.name}
              </h2>
              {pkg.recommended && (
                <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 winter:text-sky-300 whitespace-nowrap shrink-0">
                  Most Booked
                </span>
              )}
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
              {pkg.tagline}
            </p>

            <div className="mt-6 border-y border-slate-200 py-5 dark:border-slate-800 winter:border-sky-300/20">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {pkg.price}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                  {pkg.billingNote}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                Typical turnaround: {pkg.turnaround}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
              {pkg.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 winter:text-sky-300"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400 winter:text-sky-200/65">
              Best for: {pkg.idealFor}
            </p>

            <div className="mt-auto pt-6">
              <a
                href={buildWhatsAppUrl(pkg.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </section>
        ))}
      </div>

      {/* How we work */}
      <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800 winter:border-sky-300/20">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50">
            How production works
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
            A lean three-step process designed to move from brief to publishable cinema assets quickly.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.step} className="surface-card rounded-xl border p-6">
              <span className="font-mono text-xs font-medium tabular-nums text-amber-700 dark:text-amber-400 winter:text-sky-300">
                {step.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={buildWhatsAppUrl('Hello Youssef, I need a custom AI production quote from YE Studio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Request Custom Quote</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-amber-500 dark:border-slate-700 dark:text-slate-200 winter:border-sky-300/30 winter:text-sky-100 transition-colors cursor-pointer"
          >
            Send Project Brief via Form
          </button>
        </div>
      </section>
    </div>
  );
}
