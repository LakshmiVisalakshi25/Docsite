import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTheme } from 'next-themes';
import {
  Sun, Moon, Menu, X, BookOpen, Search, Tag, ChevronDown,
  Copy, Check, Edit2, ChevronLeft, ChevronRight,
  MessageSquare, CheckCircle2, FileText, Code2
} from 'lucide-react';
import { getAllDocMeta, getDocContent, getDocSlugs, addHeadingIds, extractHeadings, getAllDocsForSearch, DocMeta } from '../../../lib/docs';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Props {
  doc: { title: string; description: string; content: string; slug: string };
  navDocs: DocMeta[];
  version: string;
  slug: string;
  prev: DocMeta | null;
  next: DocMeta | null;
  headings: { id: string; text: string; level: number }[];
  searchData: { id: string; title: string; content: string; url: string; locale: string }[];
}

const LANGS = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
];
const VERSIONS = ['v1', 'v2', 'v3'];

// ─── Theme Toggle ─────────────────────────────────────────────────────────────
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <button className="w-9 h-9" />;
  const dark = theme === 'dark';
  return (
    <button
      data-testid="theme-toggle"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

// ─── Language Switcher ────────────────────────────────────────────────────────
function LangSwitcher() {
  const router = useRouter();
  const { locale } = router;
  const [open, setOpen] = useState(false);
  const cur = LANGS.find(l => l.code === locale) || LANGS[0];

  return (
    <div className="relative">
      <button
        data-testid="language-switcher"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        <span>{cur.flag}</span>
        <span className="hidden sm:inline text-gray-700 dark:text-gray-300">{cur.label}</span>
        <ChevronDown size={12} className="text-gray-400" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden z-50">
            {LANGS.map(l => (
              <button key={l.code}
                onClick={() => { router.push(router.asPath, router.asPath, { locale: l.code }); setOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                  ${locale === l.code ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
              >
                <span>{l.flag}</span><span>{l.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Version Selector ─────────────────────────────────────────────────────────
function VersionSel({ version, slug }: { version: string; slug: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        data-testid="version-selector"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        <Tag size={13} className="text-blue-500" />
        <span className="text-gray-700 dark:text-gray-300 font-medium">{version.toUpperCase()}</span>
        <ChevronDown size={12} className="text-gray-400" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-1 w-32 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden z-50">
            {VERSIONS.map(v => (
              <button key={v}
                data-testid={`version-option-${v}`}
                onClick={() => { router.push(`/docs/${v}/${slug}`, undefined, { locale: router.locale }); setOpen(false); }}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                  ${version === v ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
              >
                <span>{v.toUpperCase()}</span>
                {version === v && <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 rounded-full">current</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Search ───────────────────────────────────────────────────────────────────
function SearchBox({ data }: { data: Props['searchData'] }) {
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Props['searchData']>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  useEffect(() => {
    if (!q.trim()) { setResults([]); setOpen(false); return; }
    const qLow = q.toLowerCase();
    const filtered = data.filter(d => d.locale === locale && (d.title.toLowerCase().includes(qLow) || d.content.toLowerCase().includes(qLow))).slice(0, 8);
    setResults(filtered);
    setOpen(true);
  }, [q, data, locale]);

  const noRes = open && q.trim() && results.length === 0;

  return (
    <div ref={ref} className="relative w-full max-w-xs">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          data-testid="search-input"
          type="text" value={q}
          onChange={e => setQ(e.target.value)}
          onFocus={() => q && setOpen(true)}
          placeholder={t('search')}
          className="w-full pl-8 pr-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
      </div>
      {open && (
        <div className="absolute top-full mt-1 left-0 right-0 min-w-[280px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden max-h-72 overflow-y-auto">
          {noRes ? (
            <div data-testid="search-no-results" className="px-4 py-5 text-center text-sm text-gray-400">{t('no_results')} &ldquo;{q}&rdquo;</div>
          ) : (
            <ul data-testid="search-results">
              {results.map(r => (
                <li key={r.id}>
                  <Link href={r.url} locale={locale} onClick={() => { setOpen(false); setQ(''); }}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 no-underline group">
                    <FileText size={13} className="text-gray-400 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">{r.title}</p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{r.content.slice(0, 70)}...</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Table of Contents ────────────────────────────────────────────────────────
function TOC({ headings }: { headings: Props['headings'] }) {
  const { t } = useTranslation('common');
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!headings.length) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-80px 0px -70% 0px' }
    );
    headings.forEach(h => { const el = document.getElementById(h.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [headings]);

  if (!headings.length) return null;
  return (
    <nav data-testid="table-of-contents" className="sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto">
      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">{t('table_of_contents')}</p>
      <ul className="space-y-1">
        {headings.map(h => {
          const isActive = active === h.id;
          return (
            <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 10}px` }}>
              <a href={`#${h.id}`}
                data-testid={`toc-link-${h.id}`}
                data-active={isActive ? 'true' : 'false'}
                className={`block text-sm py-0.5 pl-3 border-l-2 no-underline transition-colors
                  ${isActive ? 'border-blue-500 text-blue-600 dark:text-blue-400 font-medium' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'}`}
              >{h.text}</a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// ─── Feedback ─────────────────────────────────────────────────────────────────
function Feedback() {
  const { t } = useTranslation('common');
  const [done, setDone] = useState(false);
  const [val, setVal] = useState('');
  return (
    <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare size={16} className="text-gray-400" />
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t('feedback_title')}</span>
      </div>
      {done ? (
        <div data-testid="feedback-success-message" className="flex items-center gap-2 px-4 py-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl text-sm font-medium">
          <CheckCircle2 size={15} />{t('feedback_success')}
        </div>
      ) : (
        <div className="space-y-3">
          <textarea data-testid="feedback-input" value={val} onChange={e => setVal(e.target.value)}
            placeholder={t('feedback_placeholder')} rows={3}
            className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          <button data-testid="feedback-submit" onClick={() => { if (val.trim()) setDone(true); }} disabled={!val.trim()}
            className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg transition-colors">
            {t('feedback_submit')}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Code Block ───────────────────────────────────────────────────────────────
function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const { t } = useTranslation('common');
  const [copied, setCopied] = useState(false);
  const copy = async () => { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div data-testid="code-block" className="relative group my-5 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-mono text-gray-500 dark:text-gray-400">{lang || 'code'}</span>
        <button data-testid="copy-code-button" onClick={copy}
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? t('copied') : t('copy_code')}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 bg-gray-900 text-gray-100 text-sm leading-relaxed m-0 font-mono"><code>{code}</code></pre>
    </div>
  );
}

// ─── Doc Renderer ──────────────────────────────────────────────────────────────
function DocRenderer({ html }: { html: string }) {
  const parts: { type: 'html' | 'code'; content: string; lang?: string }[] = [];
  const re = /<pre><code(?:\s+class="language-([^"]*)")?>([\s\S]*?)<\/code><\/pre>/gi;
  let last = 0, m;
  while ((m = re.exec(html)) !== null) {
    if (m.index > last) parts.push({ type: 'html', content: html.slice(last, m.index) });
    const code = m[2].replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
    parts.push({ type: 'code', content: code, lang: m[1] || '' });
    last = m.index + m[0].length;
  }
  if (last < html.length) parts.push({ type: 'html', content: html.slice(last) });
  return (
    <>
      {parts.map((p, i) =>
        p.type === 'html'
          ? <div key={i} dangerouslySetInnerHTML={{ __html: p.content }} />
          : <CodeBlock key={i} code={p.content} lang={p.lang || ''} />
      )}
    </>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function DocPage({ doc, navDocs, version, slug, prev, next, headings, searchData }: Props) {
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const [sidebar, setSidebar] = useState(false);

  return (
    <>
      <Head>
        <title>{doc.title} – DocPortal</title>
        <meta name="description" content={doc.description} />
      </Head>
      <div className="min-h-screen bg-white dark:bg-gray-950">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <header className="fixed top-0 inset-x-0 z-50 h-16 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm">
          <div className="flex items-center h-full px-4 gap-3">
            <button onClick={() => setSidebar(s => !s)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors lg:hidden">
              {sidebar ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link href="/docs/v1/introduction" locale={locale}
              className="flex items-center gap-2 font-bold text-gray-900 dark:text-white no-underline hover:opacity-80">
              <BookOpen size={20} className="text-blue-500" />
              <span>DocPortal</span>
            </Link>
            <div className="flex-1" />
            <div className="hidden sm:block">
              <SearchBox data={searchData} />
            </div>
            <Link href="/api-reference"
              className="hidden md:flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors no-underline">
              <Code2 size={14} /><span>{t('api_reference')}</span>
            </Link>
            <LangSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <div className="flex pt-16">
          {/* ── Sidebar overlay ────────────────────────────────────────────── */}
          {sidebar && <div className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={() => setSidebar(false)} />}

          {/* ── Sidebar ────────────────────────────────────────────────────── */}
          <aside data-testid="sidebar"
            className={`fixed top-16 left-0 bottom-0 z-30 w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 overflow-y-auto transition-transform duration-200
              ${sidebar ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
            <nav className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-2">
                {t('documentation')} · {version.toUpperCase()}
              </p>
              <ul className="space-y-0.5">
                {navDocs.map(d => {
                  const active = slug === d.slug;
                  return (
                    <li key={d.slug}>
                      <Link href={`/docs/${version}/${d.slug}`} locale={locale}
                        data-testid={`sidebar-nav-link-${d.slug}`}
                        onClick={() => setSidebar(false)}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors no-underline
                          ${active ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'}`}>
                        {d.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* ── Main ───────────────────────────────────────────────────────── */}
          <main className="flex-1 lg:ml-64 min-w-0">
            <div className="max-w-5xl mx-auto px-6 py-8">
              <div className="flex gap-10">
                <article className="flex-1 min-w-0">
                  {/* Toolbar */}
                  <div className="flex items-center gap-3 mb-6 flex-wrap">
                    <VersionSel version={version} slug={slug} />
                    <span className="text-gray-300 dark:text-gray-700">/</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{version} / <span className="text-gray-900 dark:text-gray-100 font-medium">{doc.title}</span></span>
                  </div>

                  {/* Content */}
                  <div data-testid="doc-content">
                    <DocRenderer html={doc.content} />
                  </div>

                  {/* Edit link */}
                  <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <a href={`https://github.com/your-org/docportal/blob/main/_docs/${locale}/${version}/${slug}.md`}
                      target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 no-underline transition-colors">
                      <Edit2 size={13} />{t('edit_page')}
                    </a>
                  </div>

                  {/* Prev / Next */}
                  {(prev || next) && (
                    <div className="grid grid-cols-2 gap-4 mt-8">
                      {prev ? (
                        <Link href={`/docs/${version}/${prev.slug}`} locale={locale}
                          className="flex flex-col p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors no-underline group">
                          <span className="text-xs text-gray-400 flex items-center gap-1 mb-1"><ChevronLeft size={11} />Previous</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">{prev.title}</span>
                        </Link>
                      ) : <div />}
                      {next && (
                        <Link href={`/docs/${version}/${next.slug}`} locale={locale}
                          className="flex flex-col items-end p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors no-underline group">
                          <span className="text-xs text-gray-400 flex items-center gap-1 mb-1">Next<ChevronRight size={11} /></span>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">{next.title}</span>
                        </Link>
                      )}
                    </div>
                  )}
                  <Feedback />
                </article>

                {/* TOC */}
                <div className="hidden xl:block w-52 shrink-0">
                  <TOC headings={headings} />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

// ─── Static Generation ────────────────────────────────────────────────────────
export const getStaticPaths: GetStaticPaths = async () => {
  const locales = ['en', 'es', 'fr', 'de'];
  const versions = ['v1', 'v2', 'v3'];
  const paths: { params: { version: string; slug: string }; locale: string }[] = [];

  for (const locale of locales) {
    for (const version of versions) {
      const slugs = new Set([...getDocSlugs(locale, version), ...getDocSlugs('en', version)]);
      for (const slug of slugs) paths.push({ params: { version, slug }, locale });
    }
  }
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const version = params?.version as string;
  const slug = params?.slug as string;
  const loc = locale || 'en';

  const doc = await getDocContent(loc, version, slug);
  if (!doc) return { notFound: true };

  const html = addHeadingIds(doc.content);
  const headings = extractHeadings(html);
  const rawNavDocs = getAllDocMeta(loc, version);
  const navDocs = rawNavDocs.length > 0 ? rawNavDocs : getAllDocMeta('en', version);
  const idx = navDocs.findIndex(d => d.slug === slug);

  return {
    props: {
      doc: { title: doc.title, description: doc.description, content: html, slug },
      navDocs,
      version,
      slug,
      prev: idx > 0 ? navDocs[idx - 1] : null,
      next: idx < navDocs.length - 1 ? navDocs[idx + 1] : null,
      headings,
      searchData: getAllDocsForSearch(),
      ...(await serverSideTranslations(loc, ['common'])),
    },
    revalidate: 60,
  };
};
