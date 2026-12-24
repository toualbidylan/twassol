import { Link, NavLink } from 'react-router-dom';
import { SHOP } from '../config';

const LANGS = { fr: 'FR', ar: 'ع', en: 'EN' };

function Nav({ t, className }) {
  return (
    <nav className={className}>
      {[['/gallery', t.nav.models], ['/pricing', t.nav.pricing], ['/contact', t.nav.about]].map(([to, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => `whitespace-nowrap py-2 text-sm font-medium underline-offset-8 ${isActive ? 'underline decoration-sun decoration-2' : 'hover:underline'}`}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export function Header({ t, lang, setLang }) {
  return (
    <header className="relative z-10 border-b border-white/25 text-white">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap">
          <img src="/favicon.svg" alt="" className="h-8 w-8 ring-1 ring-white/70" />
          <span className="font-display text-3xl uppercase" dir="ltr">El Twassol</span>
        </Link>
        <Nav t={t} className="hidden gap-8 md:flex" />
        <div className="flex items-center gap-3">
          <div className="flex text-sm" dir="ltr">
            {Object.entries(LANGS).map(([code, label]) => (
              <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}
                className={`h-9 min-w-[32px] px-1.5 font-medium ${lang === code ? 'bg-white text-blue' : 'text-white/70 hover:text-white'}`}>
                {label}
              </button>
            ))}
          </div>
          <Link to="/order" className="hidden bg-sun px-4 py-2 text-sm font-semibold text-ink sm:block">
            {t.nav.order}
          </Link>
        </div>
      </div>
      <div className="wrap flex items-center justify-between border-t border-white/25 md:hidden">
        <Nav t={t} className="flex gap-5" />
        <Link to="/order" className="py-2 text-sm font-semibold text-sun sm:hidden">{t.nav.order}</Link>
      </div>
    </header>
  );
}

export function Footer({ t }) {
  return (
    <footer className="mt-20 bg-ink py-10 text-sm text-white">
      <div className="wrap flex flex-col justify-between gap-3 sm:flex-row">
        <p>El Twassol · التواصل — {t.footer}</p>
        <a href={`tel:${SHOP.phone.replace(/\s/g, '')}`} dir="ltr" className="font-semibold">{SHOP.phone}</a>
      </div>
    </footer>
  );
}
