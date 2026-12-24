import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card3DScene from '../components/Card3DScene';
import { CUSTOM_3D_MODELS } from '../models/loader';

export default function HomePage({ t, selectedFormat }) {
  const defaultCustomUrl = CUSTOM_3D_MODELS[0]?.url || null;

  return (
    <div>
      {/* Full-bleed Hero with 3D Card Showcase behind the text */}
      <section className="relative flex min-h-[580px] items-end overflow-hidden bg-[#09090B] pb-14 pt-48 text-white sm:min-h-[600px] sm:items-center sm:py-28">
        <Card3DScene
          backgroundMode
          formatId={selectedFormat}
          customModelUrl={defaultCustomUrl}
        />

        {/* Responsive scrim: bottom-up on mobile, left-to-right on desktop */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/75 to-transparent lg:bg-gradient-to-r lg:from-[#09090B]/92 lg:via-[#09090B]/55 lg:to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-sm">
              {t.home.badge}
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
              {t.home.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-lg">
              {t.home.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                to="/order"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-[#2563EB]"
              >
                {t.home.ctaOrder}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                {t.nav.pricing}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="border-b border-zinc-200 bg-[#FAFAFA] py-10 dark:border-zinc-800 dark:bg-[#09090B] sm:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:gap-6 sm:px-6 lg:grid-cols-4">
          {t.home.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#111114] sm:p-5"
            >
              <p className="font-display text-xl font-bold text-[#09090B] dark:text-white sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Step Workflow */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-[#09090B] dark:text-white sm:text-3xl">
            {t.home.howTitle}
          </h2>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
            {t.home.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]"
              >
                <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-blue-400">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#09090B] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
