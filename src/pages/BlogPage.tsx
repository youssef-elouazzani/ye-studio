import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock, Link2, Share2 } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { AdSenseBox } from '../components/AdSenseBox';
import { SafeImage } from '../components/SafeImage';
import { copyTextSafely } from '../components/PromptCard';

interface BlogPageProps {
  selectedSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
}

function ArticleView({
  post,
  onBack,
  onSelectArticle,
}: {
  post: BlogPost;
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
}) {
  const [linkCopied, setLinkCopied] = useState(false);
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const shareUrl = `${window.location.origin}${window.location.pathname}#/blog/${post.slug}`;
  const shareText = `${post.title} — YE Studio by Youssef El Ouazzani`;

  const handleCopyLink = async () => {
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-400 winter:text-sky-200/80 winter:hover:text-sky-200 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to all articles</span>
      </button>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
            <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="hero-frost-title mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
            {post.subtitle}
          </p>

          {/* Author & Share Row */}
          <div className="mt-6 flex flex-col gap-4 border-y border-slate-200 py-4 dark:border-slate-800 winter:border-sky-300/20 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <SafeImage
                src="/src/assets/images/director_portrait_moody_1798179048667.jpg"
                alt="Portrait of Youssef El Ouazzani"
                fallbackTitle="YE"
                className="h-11 w-11 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {post.author}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                  Founder &amp; Prompt Director, YE Studio
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70 mr-1">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                Share
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:border-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 transition-colors cursor-pointer"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:border-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 transition-colors"
              >
                X / Twitter
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 winter:border-sky-300/25 winter:bg-[#0f213b]/75 winter:text-sky-100 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800 winter:border-sky-300/20">
            <SafeImage
              src={post.coverImage}
              alt={post.coverAlt}
              fallbackTitle={post.title}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="editorial-prose mt-8 text-base text-slate-700 dark:text-slate-300 winter:text-sky-100/85">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="surface-card my-6 rounded-xl border p-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200 winter:text-sky-100">
                    {section.callout}
                  </div>
                )}
                {section.adAfter && (
                  <div className="my-8">
                    <AdSenseBox format="horizontal" slotLabel="In-Article Responsive Ad" />
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Posts */}
          <section className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800 winter:border-sky-300/20">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50">
              Related Posts
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedPosts.map((rel) => (
                <button
                  key={rel.slug}
                  type="button"
                  onClick={() => onSelectArticle(rel.slug)}
                  className="surface-card group flex flex-col overflow-hidden rounded-xl border text-left cursor-pointer"
                >
                  <div className="overflow-hidden bg-slate-900">
                    <SafeImage
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      fallbackTitle={rel.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                      {rel.category} · {rel.readingTime}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400 winter:text-sky-50 winter:group-hover:text-sky-300">
                      {rel.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="surface-card rounded-xl border p-5">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
              About the Author
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
              Youssef El Ouazzani runs YE Studio, documenting practical camera language, lighting
              ratios, and honest tool benchmarks across Seedance, Nano Banana, and Picsart AI.
            </p>
            <a
              href="https://instagram.com/ysf0e"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-xs font-semibold text-amber-700 hover:underline dark:text-amber-400 winter:text-sky-300"
            >
              Follow @ysf0e on Instagram →
            </a>
          </div>

          <AdSenseBox format="rectangle" slotLabel="Sidebar 300×250 Display Ad" />

          <div className="surface-card rounded-xl border p-5">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
              More Guides
            </h2>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 winter:divide-sky-300/15">
              {relatedPosts.map((other) => (
                <button
                  key={other.slug}
                  type="button"
                  onClick={() => onSelectArticle(other.slug)}
                  className="group block w-full py-3.5 text-left first:pt-0 last:pb-0 cursor-pointer"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                    {other.category} · {other.readingTime}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400 winter:text-sky-50 winter:group-hover:text-sky-300 transition-colors">
                    {other.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function BlogPage({ selectedSlug, onSelectArticle }: BlogPageProps) {
  const activeArticle = selectedSlug
    ? BLOG_POSTS.find((post) => post.slug === selectedSlug) ?? null
    : null;

  if (activeArticle) {
    return (
      <ArticleView
        post={activeArticle}
        onBack={() => onSelectArticle(null)}
        onSelectArticle={(slug) => onSelectArticle(slug)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
          Editorial Blog
        </p>
        <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
          Tutorials, Comparisons &amp; Video Strategy
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
          In-depth 600+ word guides written by Youssef El Ouazzani on directing realistic AI cinema,
          choosing the right generator, and building vertical Reels hooks faster.
        </p>
      </div>

      <div className="my-8">
        <AdSenseBox format="horizontal" slotLabel="In-Article / Index Leaderboard" />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="surface-card group flex flex-col overflow-hidden rounded-xl border hover:border-amber-500/50 dark:hover:border-amber-500/40"
          >
            <button
              type="button"
              onClick={() => onSelectArticle(post.slug)}
              className="flex h-full flex-col text-left cursor-pointer"
            >
              <div className="overflow-hidden bg-slate-900">
                <SafeImage
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fallbackTitle={post.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/75">
                  <span className="font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-xl font-bold leading-snug text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-400 winter:text-sky-50 winter:group-hover:text-sky-300 transition-colors">
                  {post.title}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 winter:border-sky-300/15 winter:text-sky-200/65">
                  <span>{post.author}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400 winter:text-sky-300">
                    Read
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
