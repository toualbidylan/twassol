import { useState } from 'react';
import { DESIGN_NEEDS, MODELS, PAPERS, QR_FEE, QUANTITIES, WILAYAS, deliveryPrice, priceOrder, printPrice } from '../catalog';
import { SHOP } from '../config';
import { da } from '../i18n';
import { newRef, normalizePhone, orderMessage, sendToWebhook } from '../order';

function Field({ label, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

function Step({ n, title, children }) {
  return (
    <fieldset className="border-t-2 border-ink pt-4">
      <legend className="sr-only">{title}</legend>
      <h2 aria-hidden="true" className="mb-5 flex items-baseline gap-3 text-4xl"><span className="text-blue">{n}</span>{title}</h2>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Chips({ label, options, value, onChange }) {
  return (
    <div className="sm:col-span-2" role="group" aria-label={label}>
      <span className="label">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, text]) => (
          <button key={v} type="button" className="chip" aria-pressed={value === v} onClick={() => onChange(v)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Order({ t, lang, order, update, reset }) {
  const o = t.order;
  const [phoneError, setPhoneError] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState(false);
  const price = priceOrder(order);
  const input = (key, props) => (
    <input className="field" value={order[key]} onChange={(e) => update({ [key]: e.target.value })} {...props} />
  );

  async function submit(e) {
    e.preventDefault();
    if (!normalizePhone(order.phone)) {
      setPhoneError(true);
      document.getElementById('phone').focus();
      return;
    }
    setSending(true);
    const ref = newRef();
    const message = orderMessage(order, ref);
    const received = await sendToWebhook(order, ref, message);
    setSending(false);
    setDone({ ref, message, received });
    window.scrollTo(0, 0);
  }

  if (done) {
    return (
      <section className="wrap max-w-2xl pt-12 text-white">
        <h1 className="h-page">{done.received ? o.receivedTitle : o.sendTitle}</h1>
        <p className="mt-4 text-lg">{done.received ? o.receivedText : o.sendText}</p>
        <pre dir="ltr" className="mt-6 whitespace-pre-wrap bg-white text-ink p-5 text-start font-sans text-sm">{done.message}</pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn-main" target="_blank" rel="noreferrer" href={`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(done.message)}`}>
            {o.whatsapp}
          </a>
          <button type="button" className="btn-line" onClick={() => navigator.clipboard?.writeText(done.message).then(() => setCopied(true))}>
            {copied ? o.copied : o.copy}
          </button>
          <button type="button" className="btn-line" onClick={() => setDone(null)}>{o.edit}</button>
          <button type="button" className="min-h-[48px] px-3 text-sun underline" onClick={() => { reset(); setDone(null); }}>{o.again}</button>
        </div>
        {order.need !== 'design' && <p className="mt-5 text-white/80">{o.attach}</p>}
      </section>
    );
  }

  const rows = [
    [`${order.quantity} ${t.cards} · ${t.papers[order.paper][0]}`, da(price.print, lang)],
    order.qr && [o.qr, da(price.qr, lang)],
    [o.delivery, price.delivery === null ? o.pickWilaya : price.delivery === 0 ? t.free : da(price.delivery, lang)],
  ].filter(Boolean);

  const model = MODELS.find((m) => m.id === order.model);

  return (
    <section className="wrap max-w-3xl pt-10">
      <h1 className="h-page text-white">{o.title}</h1>
      <p className="mt-3 text-white/80">{o.lead}</p>

      <form onSubmit={submit} className="paper-sheet mt-8">
        <div className="space-y-12 px-5 pb-8 pt-4 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <span className="font-semibold uppercase">{o.slip} · El Twassol</span>
            {model && (
              <span>{o.model} : <strong className="text-ink">{model.company}</strong>{' '}
                <button type="button" className="underline" onClick={() => update({ model: '' })}>{o.remove}</button>
              </span>
            )}
          </div>

          <Step n="1" title={o.printStep}>
            <Chips label={t.paperLabel} value={order.paper} onChange={(paper) => update({ paper })}
              options={PAPERS.map((p) => [p.id, t.papers[p.id][0]])} />
            <Chips label={t.qtyLabel} value={order.quantity} onChange={(quantity) => update({ quantity })}
              options={Object.keys(QUANTITIES).map((q) => [+q, `${q} · ${da(printPrice(order.paper, q), lang)}`])} />
            <Field label={o.need} className="sm:col-span-2">
              <select className="field" value={order.need} onChange={(e) => update({ need: e.target.value })}>
                {DESIGN_NEEDS.map((n) => <option key={n} value={n}>{t.needs[n]}</option>)}
              </select>
            </Field>
            <label className="flex min-h-[48px] items-center gap-3 sm:col-span-2">
              <input type="checkbox" className="h-5 w-5 accent-blue" checked={order.qr}
                onChange={(e) => { update({ qr: e.target.checked })}} />
              <span>{o.qr} (+{da(QR_FEE, lang)})</span>
            </label>
            {order.qr && <Field label={o.qrLink} className="sm:col-span-2">{input('qrLink', { dir: 'ltr' })}</Field>}
            <Field label={o.notes} className="sm:col-span-2">
              <textarea className="field" rows={3} dir="auto" value={order.notes} onChange={(e) => update({ notes: e.target.value })} />
            </Field>
          </Step>

          <Step n="2" title={o.cardStep}>
            <Field label={o.name}>{input('name', { required: true, autoComplete: 'name', dir: 'auto' })}</Field>
            <Field label={o.role}>{input('role', { dir: 'auto' })}</Field>
            <Field label={o.company}>{input('company', { autoComplete: 'organization', dir: 'auto' })}</Field>
            <Field label={o.city}>{input('city', { dir: 'auto' })}</Field>
          </Step>

          <Step n="3" title={o.you}>
            <Field label={o.phone} className="sm:col-span-2">
              <input id="phone" className="field text-start" type="tel" dir="ltr" required autoComplete="tel" placeholder="05 / 06 / 07 …"
                aria-invalid={phoneError} value={order.phone}
                onChange={(e) => { update({ phone: e.target.value }); setPhoneError(false); }} />
              {phoneError && <span role="alert" className="mt-1 block text-sm font-medium text-red-700">{o.phoneError}</span>}
            </Field>
          </Step>

          <Step n="4" title={o.deliveryStep}>
            <Field label={o.wilaya}>
              <select className="field" required value={order.wilaya} onChange={(e) => update({ wilaya: e.target.value })}>
                <option value="">{o.pickWilaya}</option>
                {WILAYAS.map(([code, fr, ar]) => <option key={code} value={code}>{code} - {lang === 'ar' ? ar : fr}</option>)}
              </select>
            </Field>
            <Field label={o.method}>
              <select className="field" value={order.method} onChange={(e) => update({ method: e.target.value })}>
                {['home', 'desk'].map((m) => (
                  <option key={m} value={m}>
                    {o[m]}{order.wilaya && ` — ${deliveryPrice(order.wilaya, m) ? da(deliveryPrice(order.wilaya, m), lang) : t.free}`}
                  </option>
                ))}
              </select>
            </Field>
          </Step>

        </div>

        {/* le talon détachable */}
        <div className="border-t-4 border-dashed border-ink/40 bg-sun px-5 py-6 sm:px-10">
          <dl className="space-y-1">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t-2 border-ink pt-3">
              <dt className="font-semibold">{price.delivery === null ? o.beforeDelivery : o.total}</dt>
              <dd aria-live="polite" className="font-display text-6xl">{da(price.total, lang)}</dd>
            </div>
          </dl>
          <button type="submit" disabled={sending} className="btn mt-4 w-full bg-ink text-white disabled:opacity-60">
            {sending ? o.sending : o.submit}
          </button>
        </div>
      </form>
    </section>
  );
}
