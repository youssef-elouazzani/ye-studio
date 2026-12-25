import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import {
  PROMPT_CATEGORIES,
  PROMPT_MODELS,
  PROMPT_RATIOS,
  PromptCategory,
  PromptModel,
  PromptRatio,
} from '../data/prompts';
import { buildWhatsAppUrl } from '../data/services';

interface SubmittedPrompt {
  id: string;
  name: string;
  email: string;
  title: string;
  category: PromptCategory;
  model: PromptModel;
  ratio: PromptRatio;
  promptText: string;
  submittedAt: string;
}

const STORAGE_KEY = 'ye-studio-submitted-prompts';

function loadSubmissions(): SubmittedPrompt[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SubmittedPrompt[]) : [];
  } catch {
    return [];
  }
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PromptCategory>('Video');
  const [model, setModel] = useState<PromptModel>('Seedance');
  const [ratio, setRatio] = useState<PromptRatio>('9:16');
  const [promptText, setPromptText] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedPrompt | null>(null);
  const [submissions, setSubmissions] = useState<SubmittedPrompt[]>(loadSubmissions);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !title.trim() || !promptText.trim()) {
      setError('Please complete your name, email, prompt title, and full prompt text.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so we can credit or reply to you.');
      return;
    }

    const entry: SubmittedPrompt = {
      id: `sub-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      title: title.trim(),
      category,
      model,
      ratio,
      promptText: promptText.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const next = [entry, ...submissions].slice(0, 6);
    setSubmissions(next);
    setLastSubmitted(entry);
    setError('');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    setName('');
    setEmail('');
    setTitle('');
    setPromptText('');
    setNotes('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left info */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 winter:text-sky-300">
            Contact &amp; Submissions
          </p>
          <h1 className="hero-frost-title mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 winter:text-sky-50 sm:text-4xl">
            Submit a Prompt or Start a Project
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
            Send a tested Seedance, Nano Banana, or Picsart AI prompt for review, or message Youssef
            El Ouazzani directly about custom commercial visuals.
          </p>

          <div className="mt-8 space-y-5 border-t border-slate-200 pt-6 dark:border-slate-800 winter:border-sky-300/20">
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 winter:text-sky-300"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  Direct Editorial Desk
                </p>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400 winter:text-sky-100/75">
                  youssef@yestudio.example
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 winter:text-sky-300"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  Fast WhatsApp Inquiry
                </p>
                <a
                  href={buildWhatsAppUrl('Hello Youssef, I am reaching out from the YE Studio Contact page.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400 winter:text-sky-300"
                >
                  Open WhatsApp Chat →
                </a>
              </div>
            </div>
          </div>

          {submissions.length > 0 && (
            <div className="surface-card mt-10 rounded-xl border p-5">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                Your Recent Submissions ({submissions.length})
              </h2>
              <div className="mt-3 divide-y divide-slate-200 dark:divide-slate-800 winter:divide-sky-300/15">
                {submissions.slice(0, 3).map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 winter:text-sky-200/70">
                      {item.model} · {item.category} · {item.ratio} · {item.submittedAt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <div className="surface-card rounded-2xl border p-6 sm:p-8">
            {lastSubmitted ? (
              <div className="py-6 text-center sm:text-left">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 winter:bg-sky-300/15 winter:text-sky-300">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-slate-100 winter:text-sky-50">
                  Prompt received
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 winter:text-sky-100/80">
                  Thank you,{' '}
                  <span className="font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                    {lastSubmitted.name}
                  </span>
                  . Your prompt{' '}
                  <span className="font-medium text-slate-900 dark:text-slate-100 winter:text-sky-50">
                    “{lastSubmitted.title}”
                  </span>{' '}
                  ({lastSubmitted.model} · {lastSubmitted.ratio}) has been saved for editorial review
                  by Youssef El Ouazzani.
                </p>
                <button
                  type="button"
                  onClick={() => setLastSubmitted(null)}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 winter:bg-sky-300 winter:text-[#0a1628] transition-colors cursor-pointer"
                >
                  Submit Another Prompt
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nadia Benali"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-title"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                  >
                    Prompt Title
                  </label>
                  <input
                    id="contact-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Foggy Harbor Ferry Tracking Shot"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-category"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                    >
                      Category
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as PromptCategory)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 focus:border-amber-500 dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50 cursor-pointer"
                    >
                      {PROMPT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-model"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                    >
                      AI Model
                    </label>
                    <select
                      id="contact-model"
                      value={model}
                      onChange={(e) => setModel(e.target.value as PromptModel)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 focus:border-amber-500 dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50 cursor-pointer"
                    >
                      {PROMPT_MODELS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-ratio"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                    >
                      Aspect Ratio
                    </label>
                    <select
                      id="contact-ratio"
                      value={ratio}
                      onChange={(e) => setRatio(e.target.value as PromptRatio)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-sm text-slate-900 focus:border-amber-500 dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50 cursor-pointer"
                    >
                      {PROMPT_RATIOS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-prompt"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                  >
                    Full Prompt Text
                  </label>
                  <textarea
                    id="contact-prompt"
                    rows={5}
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    placeholder="Describe camera movement, lens focal length, lighting direction, subject motion, and film texture..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 p-3.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 winter:text-sky-100"
                  >
                    Optional Notes
                  </label>
                  <input
                    id="contact-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Instagram handle for credit, seed note, or project brief"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-500 focus:bg-white dark:border-slate-700 dark:bg-[#0B0F17] dark:text-slate-100 winter:border-sky-300/25 winter:bg-[#0a1628]/80 winter:text-sky-50"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 winter:bg-sky-300 winter:text-[#0a1628] winter:hover:bg-sky-200 transition-colors cursor-pointer sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Prompt</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
