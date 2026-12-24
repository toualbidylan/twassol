import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Truck } from 'lucide-react';
import {
  CARD_FORMATS,
  QUANTITIES,
  DELIVERY_RATES,
} from '../data/catalog';

export default function PricingPage({ t, setSelectedFormat }) {
  const navigate = useNavigate();

  const handleChoose = (id) => {
    setSelectedFormat(id);
    navigate('/order');
  };

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
            {t.formats.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#09090B] dark:text-white sm:text-4xl">
            {t.formats.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            {t.formats.subtitle}
          </p>
        </div>

        {/* Paper Stock Cards */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {CARD_FORMATS.map((item) => {
            const info = t.formats.items[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114] sm:p-7"
              >
                <div>
                  <h2 className="font-display text-xl font-bold text-[#09090B] dark:text-white">
                    {info.name}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {item.specs}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold text-[#09090B] dark:text-white">
                      {item.pricePer100.toLocaleString()} DA
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.formats.per100}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {info.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoose(item.id)}
                  className="mt-7 w-full rounded-lg bg-[#09090B] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-white dark:text-[#09090B] dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  {t.formats.selectBtn}
                </button>
              </div>
            );
          })}
        </div>

        {/* Volume Table & Delivery */}
        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]">
            <h3 className="font-display text-lg font-semibold text-[#09090B] dark:text-white">
              {t.formats.volumeTitle}
            </h3>
            <div className="mt-4 divide-y divide-zinc-100 text-sm dark:divide-zinc-800">
              {QUANTITIES.map((q) => (
                <div key={q.value} className="flex justify-between py-2.5">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {q.value} {t.order.cardsUnit} (Mat / Brillant 350g)
                  </span>
                  <span className="font-semibold text-[#09090B] dark:text-white">
                    {(1000 * q.multiplier).toLocaleString()} DA
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
              <h3 className="font-display text-lg font-semibold text-[#09090B] dark:text-white">
                {t.formats.deliveryTitle}
              </h3>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="font-medium text-[#09090B] dark:text-white">
                  {t.formats.deliveryAlgiers}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" />
                <span>
                  {t.formats.deliveryOutside} ({DELIVERY_RATES.outside.stopdesk}–{DELIVERY_RATES.outside.domicile} DA)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
