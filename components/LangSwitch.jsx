'use client';
import { usePathname } from 'next/navigation';

// Sections that exist with the same path in both languages.
const SHARED = new Set(['', '/blog', '/resources', '/resources/glossary', '/tools', '/ea', '/checklist', '/checklist/download', '/about', '/contact', '/legal']);

export default function LangSwitch({ lang, dark = false }) {
  const pathname = usePathname() || `/${lang}`;
  const other = lang === 'it' ? 'en' : 'it';
  const rest = pathname.replace(/^\/(it|en)/, '').replace(/\/$/, '');
  // Article and calculator slugs differ by language: without JS, fall back to the section page.
  const fallback = `/${other}${SHARED.has(rest) ? rest : rest.replace(/^(\/[^/]+).*$/, '$1')}`;
  const go = (e) => {
    const link = document.querySelector(`link[rel="alternate"][hreflang="${other}"]`);
    if (link?.href) {
      e.preventDefault();
      window.location.href = link.href;
    }
  };
  return (
    <a href={fallback} onClick={go} hrefLang={other}
      className={`inline-flex min-h-[36px] items-center rounded-[10px] border px-3 text-xs font-bold uppercase tracking-wider ${dark ? 'border-nightline text-nightmute hover:border-white hover:text-white' : 'border-line text-soft hover:border-brand hover:text-brand'}`}
      aria-label={other === 'en' ? 'Switch to English' : 'Passa all’italiano'}>
      {other}
    </a>
  );
}
