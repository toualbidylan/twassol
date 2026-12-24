import React from 'react';
import { Check, Clock, MapPin, Phone } from 'lucide-react';
import Logo from '../components/Logo';

export default function ContactPage({ t }) {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
              {t.contact.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#09090B] dark:text-white sm:text-4xl">
              {t.contact.title}
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t.contact.subtitle}
            </p>
          </div>
          <Logo className="h-16 w-16 shrink-0" />
        </div>

        {/* Story & Print Standards */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114] sm:p-7">
            <h2 className="font-display text-lg font-bold text-[#09090B] dark:text-white">
              {t.contact.storyTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.contact.storyBody}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114] sm:p-7">
            <h2 className="font-display text-lg font-bold text-[#09090B] dark:text-white">
              {t.contact.specsTitle}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              {t.contact.specsList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Workshop Info */}
        <div className="mt-6 grid gap-4 sm:gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]">
            <MapPin className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
            <h2 className="mt-4 font-display text-base font-semibold text-[#09090B] dark:text-white">
              {t.contact.addressTitle}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {t.contact.addressValue}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]">
            <Phone className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
            <h2 className="mt-4 font-display text-base font-semibold text-[#09090B] dark:text-white">
              {t.contact.phoneTitle}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400" dir="ltr">
              0550 00 00 00
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114]">
            <Clock className="h-5 w-5 text-[#1D4ED8] dark:text-blue-400" />
            <h2 className="mt-4 font-display text-base font-semibold text-[#09090B] dark:text-white">
              {t.contact.hoursTitle}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {t.contact.hoursValue}
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111114] sm:mt-8 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#09090B] dark:text-white">
            {t.contact.faqTitle}
          </h2>
          <div className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-800">
            {t.contact.faqs.map((faq) => (
              <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-[#09090B] dark:text-white">
                  {faq.q}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
