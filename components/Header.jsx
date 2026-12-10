import Link from 'next/link';
import Logo from './Logo';
import LangSwitch from './LangSwitch';
import { nav } from '@/lib/site';

export default function Header({ lang }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/90 text-white backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href={`/${lang}`} aria-label="QuotAlfa — home"><Logo /></Link>
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-nightmute lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={`/${lang}${n.href}`} className="transition hover:text-white">{n[lang]}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} dark />
          <Link href={`/${lang}/checklist`} className="hidden min-h-[44px] items-center rounded-[12px] bg-white px-5 text-sm font-bold text-night transition hover:bg-[#E8EEFA] sm:inline-flex">
            {lang === 'it' ? 'Checklist gratuita' : 'Free checklist'}
          </Link>
        </div>
      </div>
      <nav className="wrap flex gap-6 overflow-x-auto border-t border-white/10 py-3 text-sm font-medium text-nightmute lg:hidden" aria-label="Mobile">
        {nav.map((n) => (
          <Link key={n.href} href={`/${lang}${n.href}`} className="whitespace-nowrap hover:text-white">{n[lang]}</Link>
        ))}
      </nav>
    </header>
  );
}
