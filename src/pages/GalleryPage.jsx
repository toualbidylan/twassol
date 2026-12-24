import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CARD_FORMATS, GALLERY_SAMPLES } from '../data/catalog';

const THEME_CLASSES = {
  light: 'bg-[#FAFAFA] text-[#09090B] border-zinc-200',
  dark: 'bg-[#111114] text-white border-zinc-800',
  kraft: 'bg-[#C8AD88] text-[#231A12] border-[#B2956E]',
  medical: 'bg-white text-[#0F172A] border-blue-100',
  accent: 'bg-[#1D4ED8] text-white border-blue-700',
};

export default function GalleryPage({
  t,
  setSelectedFormat,
  setSelectedPreset,
}) {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const filtered =
    filter === 'all'
      ? GALLERY_SAMPLES
      : GALLERY_SAMPLES.filter((s) => s.formatId === filter);

  const handleOrderSimilar = (sample) => {
    setSelectedFormat(sample.formatId);
    setSelectedPreset({
      category: sample.category,
      style: sample.style,
    });
    navigate('/order');
  };

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
              {t.gallery.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#09090B] dark:text-white sm:text-4xl">
              {t.gallery.title}
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                filter === 'all'
                  ? 'border-[#09090B] bg-[#09090B] text-white dark:border-white dark:bg-white dark:text-[#09090B]'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300'
              }`}
            >
              {t.gallery.filterAll}
            </button>
            {CARD_FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  filter === f.id
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300'
                }`}
              >
                {t.formats.items[f.id].name}
              </button>
            ))}
          </div>
        </div>

        {/* Specimen Grid */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sample) => (
            <div
              key={sample.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114]"
            >
              {/* Tactile Card Specimen */}
              <div
                className={`flex aspect-[85/55] flex-col justify-between rounded-xl border p-5 shadow-sm ${
                  THEME_CLASSES[sample.theme]
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                    {sample.company}
                  </span>
                  <span className="text-[10px] opacity-60">85×55mm</span>
                </div>

                <div>
                  <p className="font-display text-lg font-bold tracking-tight">
                    {sample.name}
                  </p>
                  <p className="text-xs opacity-75">{sample.role}</p>
                </div>

                <div className="flex items-center justify-between border-t border-current/15 pt-2.5 text-[11px] opacity-80">
                  <span dir="ltr">{sample.phone}</span>
                  <span>{sample.city}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#09090B] dark:text-white">
                    {t.formats.items[sample.formatId].name}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t.order.categories[sample.category]} •{' '}
                    {t.order.styles[sample.style]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOrderSimilar(sample)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#1D4ED8] hover:text-white dark:bg-zinc-800 dark:text-white dark:hover:bg-[#1D4ED8]"
                >
                  {t.gallery.useTemplate}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
