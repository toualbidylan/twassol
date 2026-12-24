import React, { useState } from 'react';

export default function CardPreview({
  name,
  role,
  company,
  phone,
  city,
  formatId = 'mat-350',
  t,
}) {
  const [side, setSide] = useState('front');

  const isKraft = formatId === 'kraft-300';
  const isGlossy = formatId === 'brillant-350';

  const cardSurface = isKraft
    ? 'bg-[#D8C3A5] text-[#2B2118] border-[#BFA684]'
    : isGlossy
    ? 'bg-white text-[#141413] border-[#D8D4CA] shadow-md'
    : 'bg-[#FCFBF8] text-[#141413] border-[#E2DFD7]';

  return (
    <div className="w-full max-w-[390px]">
      {/* Tactile print-proof frame with crop marks */}
      <div className="relative p-3">
        <span className="pointer-events-none absolute left-0 top-2 h-px w-3 bg-[#141413]/30" />
        <span className="pointer-events-none absolute left-2 top-0 h-3 w-px bg-[#141413]/30" />
        <span className="pointer-events-none absolute right-0 top-2 h-px w-3 bg-[#141413]/30" />
        <span className="pointer-events-none absolute right-2 top-0 h-3 w-px bg-[#141413]/30" />
        <span className="pointer-events-none absolute bottom-2 left-0 h-px w-3 bg-[#141413]/30" />
        <span className="pointer-events-none absolute bottom-0 left-2 h-3 w-px bg-[#141413]/30" />
        <span className="pointer-events-none absolute bottom-2 right-0 h-px w-3 bg-[#141413]/30" />
        <span className="pointer-events-none absolute bottom-0 right-2 h-3 w-px bg-[#141413]/30" />

        <div
          className={`flex aspect-[85/55] w-full flex-col justify-between rounded-sm border p-6 shadow-sm transition-colors ${cardSurface}`}
        >
          {side === 'front' ? (
            <>
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C84B31]">
                  {company || t.preview.sampleCompany}
                </span>
                <span className="text-[10px] text-[#6B6860]">85×55mm</span>
              </div>

              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight">
                  {name || t.preview.sampleName}
                </p>
                <p className="mt-0.5 text-xs font-medium opacity-75">
                  {role || t.preview.sampleRole}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-current/10 pt-3 text-xs opacity-80">
                <span dir="ltr">{phone || t.preview.samplePhone}</span>
                <span>{city || t.preview.sampleCity}</span>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-current/20 text-sm font-bold tracking-wider">
                {(company || t.preview.sampleCompany).slice(0, 2).toUpperCase()}
              </div>
              <p className="mt-3 font-serif text-lg font-medium">
                {company || t.preview.sampleCompany}
              </p>
              <p className="mt-1 text-[11px] opacity-60">El Twassol • التواصل</p>
            </div>
          )}
        </div>
      </div>

      {/* Front / Back toggle */}
      <div className="mt-2 flex items-center justify-between px-3 text-xs">
        <div className="flex gap-1 rounded border border-[#E2DFD7] bg-white p-0.5">
          <button
            type="button"
            onClick={() => setSide('front')}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${
              side === 'front' ? 'bg-[#141413] text-white' : 'text-[#6B6860]'
            }`}
          >
            {t.preview.front}
          </button>
          <button
            type="button"
            onClick={() => setSide('back')}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${
              side === 'back' ? 'bg-[#141413] text-white' : 'text-[#6B6860]'
            }`}
          >
            {t.preview.back}
          </button>
        </div>
        <span className="text-[11px] text-[#6B6860]">
          {t.formats.items[formatId]?.name}
        </span>
      </div>
    </div>
  );
}
