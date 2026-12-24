import { DELIVERY, PAPERS, QR_FEE, QUANTITIES, printPrice } from '../catalog';
import { da } from '../i18n';

export default function Pricing({ t, lang, order, startOrder }) {
  const p = t.pricing;
  return (
    <section className="wrap pt-12 text-white">
      <h1 className="h-page">{p.title}</h1>
      <p className="mt-4 text-white/80">{p.lead} {PAPERS.map((x) => t.papers[x.id][0]).join(' / ')}.</p>

      <ul className="mt-10 border-t-2 border-white/30">
        {Object.keys(QUANTITIES).map((q) => {
          const price = printPrice(order.paper, q);
          return (
            <li key={q} className="border-b-2 border-white/30">
              <button type="button" onClick={() => startOrder({ quantity: +q })}
                className="group flex w-full flex-wrap items-baseline justify-between gap-x-4 px-2 py-4 text-start hover:bg-sun hover:text-ink">
                <span className="font-display text-4xl sm:text-6xl">{q} <span className="text-2xl opacity-70">{t.cards}</span></span>
                <span className="text-sm opacity-70">{(price / q).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')} {lang === 'ar' ? 'دج' : 'DA'} {p.each}</span>
                <span className="font-display text-4xl text-sun group-hover:text-ink sm:text-6xl">{da(price, lang)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm text-white/70">{p.tap}</p>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <dl className="space-y-5">
          {PAPERS.map((x) => (
            <div key={x.id}>
              <dt className="font-display text-3xl uppercase">{t.papers[x.id][0]}</dt>
              <dd className="text-white/75">{t.papers[x.id][1]}</dd>
            </div>
          ))}
        </dl>
        <div>
          <h2 className="text-4xl">{p.delivery}</h2>
          <ul className="mt-4 divide-y divide-white/25 border-y border-white/25">
            {[[p.algiers, t.free], [p.desk, da(DELIVERY.desk, lang)], [p.home, da(DELIVERY.home, lang)], [t.order.qr, da(QR_FEE, lang)]].map(([k, v]) => (
              <li key={k} className="flex justify-between gap-4 py-3"><span>{k}</span><strong>{v}</strong></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
