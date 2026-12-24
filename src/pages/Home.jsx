import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card3D from '../components/Card3D';
import { MODELS, PAPERS, QUANTITIES, printPrice } from '../catalog';
import { da } from '../i18n';

const DEPTH = { 100: 8, 200: 13, 500: 22, 1000: 36 };

export default function Home({ t, lang, order, update, startOrder }) {
  const h = t.home;
  const [side, setSide] = useState('front');
  const card = { ...MODELS[3], paper: order.paper, qr: true };

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <p aria-hidden="true" lang="ar" className="mark">التواصل</p>
        <div className="wrap relative grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.1fr] lg:py-16">
          <div className="order-last lg:order-none">
            <h1 className="text-6xl leading-[.9] sm:text-8xl">{h.title}</h1>
            <p className="mt-5 max-w-md text-lg text-white/80">{h.lead}</p>
          </div>
          <div className="px-3 pb-6 pt-14 text-center lg:py-20">
            <Card3D data={card} side={side} onSide={setSide} label={t.flip} depth={DEPTH[order.quantity]} className="mx-auto w-[86%] max-w-md" />
            <p className="mt-16 text-sm text-white/70">{t.flip}</p>
          </div>
        </div>

        {/* le comptoir : la pile au-dessus suit la quantité choisie */}
        <div className="relative border-y-2 border-white/25 bg-ink">
          <div className="wrap flex flex-col gap-6 py-6 lg:flex-row lg:items-end lg:justify-between">
            <div role="group" aria-label={t.qtyLabel}>
              <p className="mb-2 text-sm text-white/70">{t.qtyLabel}</p>
              <div className="flex gap-2">
                {Object.keys(QUANTITIES).map((q) => (
                  <button key={q} type="button" className="chip-dark" aria-pressed={order.quantity === +q} onClick={() => update({ quantity: +q })}>{q}</button>
                ))}
              </div>
            </div>
            <div role="group" aria-label={t.paperLabel}>
              <p className="mb-2 text-sm text-white/70">{t.paperLabel}</p>
              <div className="flex gap-2">
                {PAPERS.map((p) => (
                  <button key={p.id} type="button" className="chip-dark !text-lg" aria-pressed={order.paper === p.id} onClick={() => update({ paper: p.id })}>{t.papers[p.id][0]}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-6">
              <p aria-live="polite" className="whitespace-nowrap font-display text-6xl text-sun">{da(printPrice(order.paper, order.quantity), lang)}</p>
              <button type="button" className="btn-main" onClick={() => startOrder({})}>{h.cta}</button>
            </div>
          </div>
          <p className="wrap pb-5 text-sm text-white/70">{h.deliveryLine}</p>
        </div>
      </section>

      <section className="wrap pt-16 text-white">
        <h2 className="text-5xl">{h.howTitle}</h2>
        <ol className="mt-8 border-t-2 border-white/30">
          {h.steps.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 border-b-2 border-white/30 py-6 md:grid-cols-[7rem_1fr_1.4fr]">
              <span className="font-display text-6xl text-sun">{i + 1}</span>
              <h3 className="text-3xl">{title}</h3>
              <p className="col-start-2 mt-2 text-white/80 md:col-start-3 md:mt-0">{text}</p>
            </li>
          ))}
        </ol>
        <Link to="/gallery" className="btn-line mt-10">{h.see}</Link>
      </section>
    </>
  );
}
