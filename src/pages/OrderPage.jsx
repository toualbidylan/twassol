import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  FileText,
  MessageCircle,
  QrCode,
  Upload,
  X,
} from 'lucide-react';
import Card3DScene from '../components/Card3DScene';
import {
  CARD_CATEGORIES,
  CARD_FORMATS,
  CARD_STYLES,
  DELIVERY_RATES,
  QR_CODE_FEE,
  QUANTITIES,
  WILAYAS,
} from '../data/catalog';
import { CUSTOM_3D_MODELS } from '../models/loader';

export default function OrderPage({
  t,
  selectedFormat,
  setSelectedFormat,
  selectedPreset,
}) {
  const [form, setForm] = useState({
    category: selectedPreset?.category || 'commerce',
    style: selectedPreset?.style || 'minimal',
    fullName: '',
    phone: '',
    role: '',
    company: '',
    quantity: 100,
    wilayaCode: '16',
    deliveryMethod: 'domicile',
    includeQr: false,
    designNeed: 'need-design',
    notes: '',
  });
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (selectedPreset?.category || selectedPreset?.style) {
      setForm((prev) => ({
        ...prev,
        category: selectedPreset.category || prev.category,
        style: selectedPreset.style || prev.style,
      }));
    }
  }, [selectedPreset]);

  const formatObj =
    CARD_FORMATS.find((f) => f.id === selectedFormat) || CARD_FORMATS[0];
  const qtyObj =
    QUANTITIES.find((q) => q.value === Number(form.quantity)) || QUANTITIES[0];
  const wilayaObj =
    WILAYAS.find((w) => w.code === form.wilayaCode) || WILAYAS[15];

  const printCost = Math.round(formatObj.pricePer100 * qtyObj.multiplier);
  const qrCost = form.includeQr ? QR_CODE_FEE : 0;
  const deliveryCost = wilayaObj.isAlgiers
    ? DELIVERY_RATES.algiers[form.deliveryMethod]
    : DELIVERY_RATES.outside[form.deliveryMethod];
  const totalCost = printCost + qrCost + deliveryCost;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}`,
      file,
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      previewUrl: file.type.startsWith('image/')
        ? URL.createObjectURL(file)
        : null,
    }));
    setFiles((prev) => [...prev, ...incoming].slice(0, 5));
  };

  const removeFile = (id) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const refId = `ET-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const orderPayload = {
      refId,
      createdAt: new Date().toISOString(),
      ...form,
      formatId: selectedFormat,
      wilaya: `${wilayaObj.code} - ${wilayaObj.name}`,
      fileNames: files.map((f) => f.name),
      totalCost,
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem('el-twassol-orders') || '[]'
      );
      localStorage.setItem(
        'el-twassol-orders',
        JSON.stringify([orderPayload, ...existing])
      );
    } catch {
      // Ignore storage quota errors
    }

    const webhookUrl = import.meta.env.VITE_ORDER_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload),
        });
      } catch {
        // Fallback already stored locally + WhatsApp
      }
    }

    setSubmittedRef(refId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappText = encodeURIComponent(
    `Bonjour El Twassol (${submittedRef || ''}),\nNom: ${form.fullName}\nTél: ${form.phone}\nCatégorie: ${t.order.categories[form.category]} (${t.order.styles[form.style]})\nPapier: ${t.formats.items[formatObj.id].name}\nQuantité: ${form.quantity}\nQR Code: ${form.includeQr ? 'Oui' : 'Non'}\nWilaya: ${wilayaObj.code} - ${wilayaObj.name} (${form.deliveryMethod})\nRéférences: ${files.length} fichier(s)\nTotal: ${totalCost} DA`
  );

  const inputClass =
    'w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-base text-[#09090B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-blue-500 dark:focus:bg-zinc-950 sm:text-sm';

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-xl sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
            {t.order.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#09090B] dark:text-white sm:text-4xl">
            {t.order.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {t.order.subtitle}
          </p>
        </div>

        {submittedRef ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-800 dark:bg-[#111114] sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#09090B] dark:text-white">
              {t.order.successTitle}
            </h2>
            <p className="mt-1 font-mono text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
              {t.order.orderRef}: {submittedRef}
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {t.order.successMsg
                .replace('{name}', form.fullName)
                .replace('{phone}', form.phone)}
            </p>

            <div className="mt-6 space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {t.order.professionLabel}
                </span>
                <span className="font-medium text-[#09090B] dark:text-white">
                  {t.order.categories[form.category]} • {t.order.styles[form.style]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {t.order.format}
                </span>
                <span className="font-medium text-[#09090B] dark:text-white">
                  {t.formats.items[formatObj.id].name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {t.order.quantity}
                </span>
                <span className="font-medium text-[#09090B] dark:text-white">
                  {form.quantity} {t.order.cardsUnit}
                </span>
              </div>
              {form.includeQr && (
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    QR Code
                  </span>
                  <span className="font-medium text-[#09090B] dark:text-white">
                    {QR_CODE_FEE} DA
                  </span>
                </div>
              )}
              {files.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {t.order.uploadLabel}
                  </span>
                  <span className="font-medium text-[#09090B] dark:text-white">
                    {files.length} {t.order.uploadAttached}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">
                  {t.order.delivery}
                </span>
                <span className="font-medium text-[#09090B] dark:text-white">
                  {deliveryCost === 0 ? t.order.free : `${deliveryCost} DA`}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 font-bold text-[#09090B] dark:border-zinc-800 dark:text-white">
                <span>{t.order.total}</span>
                <span>{totalCost.toLocaleString()} DA</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={`https://wa.me/213550000000?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="rounded-lg border border-zinc-200 px-5 py-2.5 text-sm font-medium text-[#09090B] hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
              >
                {t.order.newOrder}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: Live 3D Preview + Summary */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-5 lg:sticky lg:top-24">
              <Card3DScene
                name={form.fullName}
                role={form.role || t.order.categories[form.category]}
                company={form.company}
                phone={form.phone}
                city={`${wilayaObj.code} - ${wilayaObj.name}`}
                formatId={selectedFormat}
                includeQr={form.includeQr}
                customModelUrl={CUSTOM_3D_MODELS[0]?.url || null}
              />

              <div className="space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-5 text-sm dark:border-zinc-800 dark:bg-[#111114] sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {t.order.summaryTitle}
                </p>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>{t.order.professionLabel}</span>
                  <span className="font-medium text-[#09090B] dark:text-white">
                    {t.order.categories[form.category]}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>
                    {t.order.subtotal} ({form.quantity} {t.order.cardsUnit})
                  </span>
                  <span className="font-medium text-[#09090B] dark:text-white">
                    {printCost.toLocaleString()} DA
                  </span>
                </div>
                {form.includeQr && (
                  <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                    <span>QR Code</span>
                    <span className="font-medium text-[#09090B] dark:text-white">
                      {QR_CODE_FEE} DA
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>{t.order.delivery}</span>
                  <span
                    className={`font-medium ${
                      deliveryCost === 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#09090B] dark:text-white'
                    }`}
                  >
                    {deliveryCost === 0 ? t.order.free : `${deliveryCost} DA`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-zinc-200 pt-2.5 text-base font-bold text-[#09090B] dark:border-zinc-800 dark:text-white">
                  <span>{t.order.total}</span>
                  <span>{totalCost.toLocaleString()} DA</span>
                </div>
              </div>
            </div>

            {/* Right: 3-Section Intuitive Order Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-8 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#111114] sm:p-8 lg:col-span-7"
            >
              {/* Section 1: Category & Style */}
              <div className="space-y-4">
                <h2 className="font-display text-base font-bold text-[#09090B] dark:text-white">
                  {t.order.step1}
                </h2>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    {t.order.professionLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CARD_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, category: cat }))
                        }
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                          form.category === cat
                            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-sm'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {t.order.categories[cat]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    {t.order.styleLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CARD_STYLES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, style: st }))
                        }
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                          form.style === st
                            ? 'border-[#09090B] bg-[#09090B] text-white dark:border-white dark:bg-white dark:text-[#09090B]'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                        }`}
                      >
                        {t.order.styles[st]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Contact Info */}
              <div className="space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                <h2 className="font-display text-base font-bold text-[#09090B] dark:text-white">
                  {t.order.step2}
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.fullName}
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder={t.order.fullNamePh}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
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
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.role}
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      placeholder={t.order.rolePh}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.company}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder={t.order.companyPh}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Paper, Quantity, Delivery & References */}
              <div className="space-y-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                <h2 className="font-display text-base font-bold text-[#09090B] dark:text-white">
                  {t.order.step3}
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.format}
                    </label>
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className={inputClass}
                    >
                      {CARD_FORMATS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {t.formats.items[f.id].name} — {f.pricePer100} DA / 100
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.quantity}
                    </label>
                    <select
                      name="quantity"
                      value={form.quantity}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {QUANTITIES.map((q) => (
                        <option key={q.value} value={q.value}>
                          {q.value} {t.order.cardsUnit}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.wilaya}
                    </label>
                    <select
                      name="wilayaCode"
                      value={form.wilayaCode}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {WILAYAS.map((w) => (
                        <option key={w.code} value={w.code}>
                          {w.code} - {w.name}
                          {w.isAlgiers ? ` (${t.order.free})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.deliveryMethodLabel}
                    </label>
                    <select
                      name="deliveryMethod"
                      value={form.deliveryMethod}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="domicile">
                        {t.order.domicile} (
                        {wilayaObj.isAlgiers
                          ? t.order.free
                          : `${DELIVERY_RATES.outside.domicile} DA`}
                        )
                      </option>
                      <option value="stopdesk">
                        {t.order.stopdesk} (
                        {wilayaObj.isAlgiers
                          ? t.order.free
                          : `${DELIVERY_RATES.outside.stopdesk} DA`}
                        )
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {t.order.design}
                    </label>
                    <select
                      name="designNeed"
                      value={form.designNeed}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {Object.entries(t.order.designOptions).map(
                        ([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {/* QR Code Upsell */}
                  <div className="flex items-end">
                    <label className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-xs font-medium text-[#09090B] transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          name="includeQr"
                          checked={form.includeQr}
                          onChange={handleChange}
                          className="h-4 w-4 rounded border-zinc-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                        />
                        <QrCode className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
                        <span className="line-clamp-1">{t.order.qrLabel}</span>
                      </span>
                      <span className="shrink-0 font-bold text-[#1D4ED8] dark:text-blue-400">
                        {t.order.qrFee}
                      </span>
                    </label>
                  </div>
                </div>

                {/* Reference Files Dropzone */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {t.order.uploadLabel}
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                      isDragging
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/5'
                        : 'border-zinc-200 bg-zinc-50/50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700'
                    }`}
                  >
                    <Upload className="h-5 w-5 text-zinc-400" />
                    <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                      {t.order.uploadHint}
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*,.pdf,.svg"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.length) addFiles(e.target.files);
                        e.target.value = '';
                      }}
                    />
                  </div>

                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((f) => (
                        <div
                          key={f.id}
                          className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900"
                        >
                          <div className="flex items-center gap-2.5 overflow-hidden">
                            {f.previewUrl ? (
                              <img
                                src={f.previewUrl}
                                alt={f.name}
                                className="h-8 w-8 shrink-0 rounded object-cover"
                              />
                            ) : (
                              <FileText className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
                            )}
                            <span className="truncate font-medium text-[#09090B] dark:text-white">
                              {f.name}
                            </span>
                            <span className="shrink-0 text-zinc-400">
                              ({f.sizeKb} KB)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(f.id)}
                            className="rounded p-1 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
                            aria-label="Remove file"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {t.order.notes}
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder={t.order.notesPh}
                    className={inputClass}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
              >
                {t.order.submit} — {totalCost.toLocaleString()} DA
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
