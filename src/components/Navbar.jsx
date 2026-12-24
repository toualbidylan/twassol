import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ lang, setLang, theme, toggleTheme, t }) {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#09090B] dark:text-white'
        : 'text-[#52525B] hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-[#09090B]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="h-8 w-8 shrink-0" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-tight text-[#09090B] dark:text-white">
              El Twassol
            </span>
            <span className="hidden text-xs font-medium text-zinc-400 sm:inline">
              التواصل
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={linkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/gallery" className={linkClass}>
            {t.nav.gallery}
          </NavLink>
          <NavLink to="/pricing" className={linkClass}>
            {t.nav.pricing}
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            {t.nav.contact}
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Day / Night Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle day/night theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Language Switcher */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 text-xs font-semibold dark:border-zinc-800 dark:bg-zinc-900">
            {['fr', 'en', 'ar'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-md px-2 py-1 uppercase transition-all ${
                  lang === code
                    ? 'bg-white text-[#09090B] shadow-sm dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <Link
            to="/order"
            className="hidden rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] sm:inline-block"
          >
            {t.nav.order}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-200 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-[#09090B] md:hidden">
          <div className="flex flex-col gap-3">
            <NavLink
              to="/"
              end
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {t.nav.home}
            </NavLink>
            <NavLink
              to="/gallery"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {t.nav.gallery}
            </NavLink>
            <NavLink
              to="/pricing"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {t.nav.pricing}
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {t.nav.contact}
            </NavLink>
            <Link
              to="/order"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-[#1D4ED8] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t.nav.order}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
