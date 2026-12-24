import { SHOP } from '../config';

export default function About({ t }) {
  const a = t.about;
  return (
    <section className="wrap grid gap-12 pt-12 text-white lg:grid-cols-[2fr_3fr]">
      <div>
        <h1 className="h-page">{a.title}</h1>
        <p className="mt-4 text-white/70">{a.lead}</p>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className="text-sm text-white/70">{a.phone}</dt>
            <dd className="flex gap-4 font-semibold">
              <a dir="ltr" href={`tel:${SHOP.phone.replace(/\s/g, '')}`}>{SHOP.phone}</a>
              <a className="text-sun underline" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
            </dd>
          </div>
          {a.info.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-white/70">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 className="text-2xl font-bold">{a.faqTitle}</h2>
        <div className="mt-4 border-t border-white/30">
          {a.faqs.map(([q, r]) => (
            <details key={q} className="border-b border-white/30">
              <summary className="cursor-pointer py-4 font-semibold">{q}</summary>
              <p className="pb-4 text-white/70">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
