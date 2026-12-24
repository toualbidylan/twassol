import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  CARD_FORMATS,
  QUANTITIES,
  WILAYAS,
  ALGIERS_DELIVERY_FEE,
  OUTSIDE_ALGIERS_DELIVERY_FEE,
} from '../data/catalog';
import CardPreview from './CardPreview';

export default function OrderForm({ selectedFormat, setSelectedFormat, t }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    role: '',
    company: '',
    quantity: 100,
    wilayaCode: '16',
    designNeed: 'need-design',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const formatObj = CARD_FORMATS.find((f) => f.id === selectedFormat) || CARD_FORMATS[0];
  const qtyObj = QUANTITIES.find((q) => q.value === Number(form.quantity)) || QUANTITIES[0];
  const wilayaObj = WILAYAS.find((w) => w.code === form.wilayaCode) || WILAYAS[0];

  const printCost = Math.round(formatObj.pricePer100 * qtyObj.multiplier);
  const deliveryCost = wilayaObj.isAlgiers
    ? ALGIERS_DELIVERY_FEE
    : OUTSIDE_ALGIERS_DELIVERY_FEE;
  const totalCost = printCost + deliveryCost;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-[#E2DFD7] bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C84B31]/10 text-[#C84B31]">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#141413]">
          {t.order.successTitle}
        </h3>
        <p className="mt-2 text-sm text-[#6B6860]">
          {t.order.successMsg
            .replace('{name}', form.fullName)
            .replace('{phone}', form.phone)}
        </p>

        <div className="mt-6 space-y-2 rounded-md border border-[#E2DFD7] bg-[#F7F5F0] p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6B6860]">{t.order.format}</span>
            <span className="font-medium text-[#141413]">
              {t.formats.items[formatObj.id].name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B6860]">{t.order.quantity}</span>
            <span className="font-medium text-[#141413]">
              {form.quantity} {t.order.cardsUnit}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B6860]">{t.order.delivery}</span>
            <span className="font-medium text-[#141413]">
              {deliveryCost === 0 ? t.order.free : `${deliveryCost} DA`}
            </span>
          </div>
          <div className="flex justify-between border-t border-[#E2DFD7] pt-2 font-semibold text-[#141413]">
            <span>{t.order.total}</span>
            <span>{totalCost.toLocaleString()} DA</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-md border border-[#E2DFD7] px-5 py-2 text-sm font-medium text-[#141413] hover:bg-[#F7F5F0]"
        >
          {t.order.newOrder}
        </button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      {/* Left: Live Card Preview & Price Breakdown */}
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="rounded-lg border border-[#E2DFD7] bg-white p-6">
          <CardPreview
            name={form.fullName}
            role={form.role}
            company={form.company}
            phone={form.phone}
            city={`${wilayaObj.code} - ${wilayaObj.name}`}
            formatId={selectedFormat}
            t={t}
          />

          <div className="mt-6 space-y-2 border-t border-[#E2DFD7] pt-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6860]">
              {t.order.summaryTitle}
            </p>
            <div className="flex justify-between text-[#6B6860]">
              <span>
                {t.order.subtotal} ({form.quantity} {t.order.cardsUnit})
              </span>
              <span className="font-medium text-[#141413]">
                {printCost.toLocaleString()} DA
              </span>
            </div>
            <div className="flex justify-between text-[#6B6860]">
              <span>{t.order.delivery}</span>
              <span
                className={`font-medium ${
                  deliveryCost === 0 ? 'text-[#C84B31]' : 'text-[#141413]'
                }`}
              >
                {deliveryCost === 0 ? t.order.free : `${deliveryCost} DA`}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E2DFD7] pt-2 text-base font-bold text-[#141413]">
              <span>{t.order.total}</span>
              <span>{totalCost.toLocaleString()} DA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Clean Order Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-lg border border-[#E2DFD7] bg-white p-6 sm:p-8 lg:col-span-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.fullName}
            </label>
            <input
              type="text"
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder={t.order.fullNamePh}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] placeholder-[#6B6860]/60 focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.phone}
            </label>
            <input
              type="tel"
              name="phone"
              required
              dir="ltr"
              value={form.phone}
              onChange={handleChange}
              placeholder={t.order.phonePh}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] placeholder-[#6B6860]/60 focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.role}
            </label>
            <input
              type="text"
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder={t.order.rolePh}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] placeholder-[#6B6860]/60 focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.company}
            </label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder={t.order.companyPh}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] placeholder-[#6B6860]/60 focus:border-[#141413] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.format}
            </label>
            <select
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value)}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            >
              {CARD_FORMATS.map((f) => (
                <option key={f.id} value={f.id}>
                  {t.formats.items[f.id].name} — {f.pricePer100} DA / 100
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.quantity}
            </label>
            <select
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            >
              {QUANTITIES.map((q) => (
                <option key={q.value} value={q.value}>
                  {q.value} {t.order.cardsUnit}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.wilaya}
            </label>
            <select
              name="wilayaCode"
              value={form.wilayaCode}
              onChange={handleChange}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            >
              {WILAYAS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.code !== '00' ? `${w.code} - ${w.name}` : w.name}
                  {w.isAlgiers ? ` (${t.order.free})` : ` (+${OUTSIDE_ALGIERS_DELIVERY_FEE} DA)`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#141413]">
              {t.order.design}
            </label>
            <select
              name="designNeed"
              value={form.designNeed}
              onChange={handleChange}
              className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] focus:border-[#141413] focus:bg-white focus:outline-none"
            >
              {Object.entries(t.order.designOptions).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#141413]">
            {t.order.notes}
          </label>
          <textarea
            name="notes"
            rows={3}
            value={form.notes}
            onChange={handleChange}
            placeholder={t.order.notesPh}
            className="w-full rounded-md border border-[#E2DFD7] bg-[#F7F5F0]/50 px-3.5 py-2.5 text-sm text-[#141413] placeholder-[#6B6860]/60 focus:border-[#141413] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-[#C84B31] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B03E26]"
        >
          {t.order.submit} — {totalCost.toLocaleString()} DA
        </button>
      </form>
    </div>
  );
}
