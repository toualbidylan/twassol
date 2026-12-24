import { useState } from 'react';
import Card from '../components/Card';
import { MODELS, PAPERS } from '../catalog';

export default function Models({ t, startOrder }) {
  const [filter, setFilter] = useState('all');
  const list = MODELS.filter((m) => filter === 'all' || m.paper === filter);

  return (
    <section className="wrap pt-12 text-white">
      <h1 className="h-page">{t.models.title}</h1>
      <p className="mt-3 max-w-xl text-white/80">{t.models.lead}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {['all', ...PAPERS.map((p) => p.id)].map((id) => (
          <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {id === 'all' ? t.models.all : t.papers[id][0]}
          </button>
        ))}
      </div>
      <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <li key={m.id}>
            <Card data={m} />
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-sm text-white/70">{t.papers[m.paper][0]}</span>
              {/* on note le modèle, jamais les textes d'exemple */}
              <button type="button" className="min-h-[44px] font-semibold text-sun underline underline-offset-4"
                onClick={() => startOrder({ model: m.id, paper: m.paper })}>
                {t.models.use}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
