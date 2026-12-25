import { SafeImage } from '../components/SafeImage';
import { RouteKey } from '../components/Navbar';

interface LegalNavProps {
  onNavigate: (route: RouteKey) => void;
}

export function AboutPage({ onNavigate }: LegalNavProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="surface-card overflow-hidden rounded-2xl border bg-slate-900">
            <SafeImage
              src="/src/assets/images/director_portrait_moody_1798179048667.jpg"
              alt="Youssef El Ouazzani standing beside a cinema camera in a dark slate studio"
              fallbackTitle="Youssef El Ouazzani"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
            Youssef El Ouazzani — Founder of YE Studio · Instagram @ysf0e
          </p>
        </div>

        <div className="md:col-span-7">
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
            About YE Studio
          </p>
          <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
            Built for creators who care about camera craft
          </h1>

          <div className="editorial-prose mt-6 text-base text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
            <p>
              YE Studio is an independent AI prompt studio and editorial resource founded by
              Youssef El Ouazzani. The site exists to solve one recurring problem in generative
              media: most public prompt lists rely on bloated buzzwords that produce glossy,
              obviously synthetic frames.
            </p>
            <p>
              Every prompt published in our Vault starts with traditional cinematography rules—lens
              focal length, physical camera movement, practical light temperature, negative prompts,
              and authentic surface imperfections—before being tested across Seedance, Nano Banana,
              and Picsart AI.
            </p>

            <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">What we publish</h2>
            <ul>
              <li>Curated video, photography, macro, commercial, drama series, and Reels hook prompts.</li>
              <li>Long-form tutorials covering pacing, lighting ratios, and motion continuity.</li>
              <li>Unbiased side-by-side tool reviews focused on real commercial output quality.</li>
              <li>Custom AI video, photography, and Reels hook production services.</li>
            </ul>

            <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
              Editorial independence
            </h2>
            <p>
              To keep the prompt archive free for filmmakers, marketers, and solo creators, YE Studio
              displays clearly labeled ad units alongside editorial pages. Advertising placements
              never influence our benchmark notes, prompt selection, or tool reviews.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('prompts')}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628] transition-colors cursor-pointer"
            >
              Browse Prompt Vault
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-amber-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 winter:border-sky-300/30 winter:bg-[#0f213b]/70 winter:text-sky-100 transition-colors cursor-pointer"
            >
              View Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
        Legal
      </p>
      <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
        Last updated: December 24, 2026
      </p>

      <div className="editorial-prose mt-8 text-base text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
        <p>
          At YE Studio (operated by Youssef El Ouazzani), respecting your privacy is part of
          maintaining a trustworthy creative resource. This Privacy Policy explains what information
          may be collected when you browse our website, read articles, save favorite prompts, or
          submit a prompt.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          1. Information you provide directly
        </h2>
        <p>
          When you use the newsletter sign-up form or the Contact &amp; Prompt Submission form, you
          may choose to provide your name, email address, and prompt content. In this client-side
          edition, your theme preference, Winter Mode toggle, saved favorite prompts, newsletter
          confirmation status, and submitted prompts are stored locally inside your browser using
          localStorage so your preferences persist across visits.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          2. Advertising and Google AdSense
        </h2>
        <p>
          YE Studio uses clearly marked advertising placements to support free access to our prompt
          archive. Third-party vendors, including Google, use cookies to serve ads based on a
          user&apos;s prior visits to this website or other websites.
        </p>
        <p>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads based on
          your visit to YE Studio and other sites on the Internet. You may opt out of personalized
          advertising by visiting Google Ads Settings (adssettings.google.com) or by visiting
          www.aboutads.info to manage third-party vendor cookies.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          3. Cookies and browser storage
        </h2>
        <p>
          We use minimal browser storage strictly to remember your display theme, Winter Mode
          setting, and bookmarked prompt favorites. You can clear or disable cookies and localStorage
          at any time through your browser settings.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          4. External links and third-party tools
        </h2>
        <p>
          Our guides reference external platforms such as Seedance, Nano Banana, Picsart AI,
          Instagram, and WhatsApp. YE Studio does not control the privacy practices of third-party
          websites, and we encourage you to review their respective policies before sharing personal
          information.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          5. Children&apos;s privacy
        </h2>
        <p>
          YE Studio does not knowingly collect personal information from children under the age of
          13. If you believe a child has submitted personal data through our contact form, please
          reach out so we can address it promptly.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          6. Contact regarding privacy
        </h2>
        <p>
          Questions about this Privacy Policy can be sent via our Contact page or directly to
          youssef@yestudio.example.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
        Legal
      </p>
      <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
        Last updated: December 24, 2026
      </p>

      <div className="editorial-prose mt-8 text-base text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
        <p>
          By accessing or using YE Studio, you agree to be bound by these Terms of Service. If you
          do not agree with any part of these terms, please discontinue use of the website.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">1. Use of prompts</h2>
        <p>
          All prompts published in the YE Studio Prompt Vault are free for you to copy, modify, and
          use in personal and commercial creative projects across AI video and image tools. You may
          not scrape, repackage, or resell the curated YE Studio prompt archive verbatim as a
          competing paid database without written permission from Youssef El Ouazzani.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          2. Editorial content and reviews
        </h2>
        <p>
          Tutorials, comparisons, and articles reflect our honest creative testing at the time of
          publication. Generative AI platforms update frequently; outputs, pricing, and model
          behavior may differ depending on version updates, seed values, and settings used outside
          YE Studio.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          3. Creative services &amp; booking
        </h2>
        <p>
          Package prices listed on the Services page represent standard starting scopes. Final
          turnaround times, deliverables, and payment terms are confirmed in writing before
          production begins.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          4. User prompt submissions
        </h2>
        <p>
          By submitting a prompt through the Contact page, you confirm that the submission is your
          original work and grant YE Studio permission to review, edit for clarity, and potentially
          publish the prompt with attribution if selected.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          5. Advertising disclosure
        </h2>
        <p>
          YE Studio displays advertising placements (including Google AdSense units) to fund
          ongoing testing and editorial publishing. Advertisements are distinct from editorial
          recommendations.
        </p>

        <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
          6. Limitation of liability
        </h2>
        <p>
          YE Studio is provided on an &ldquo;as is&rdquo; basis without warranties of any kind. Youssef El
          Ouazzani and YE Studio are not liable for any direct or indirect damages arising from your
          use of third-party AI platforms, generated media, or reliance on editorial guides.
        </p>
      </div>
    </div>
  );
}
