import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer, Header } from './components/Layout';
import Home from './pages/Home';
import Models from './pages/Models';
import Pricing from './pages/Pricing';
import Order from './pages/Order';
import About from './pages/About';
import { TEXT } from './i18n';

const EMPTY_ORDER = {
  paper: 'mat-350', quantity: 100, model: '', qr: false, qrLink: '',
  company: '', name: '', role: '', phone: '', city: '',
  wilaya: '', method: 'home', need: 'design', notes: '',
};

function savedLang() {
  try {
    const l = localStorage.getItem('et-lang');
    return TEXT[l] ? l : 'fr';
  } catch {
    return 'fr';
  }
}

export default function App() {
  const [lang, setLang] = useState(savedLang);
  const [order, setOrder] = useState(EMPTY_ORDER);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('et-lang', lang);
    } catch {
      /* stockage indisponible */
    }
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const update = (patch) => setOrder((o) => ({ ...o, ...patch }));
  const startOrder = (patch) => {
    update(patch);
    navigate('/order');
  };
  const shared = { t, lang, order, update, startOrder };

  return (
    <div className="flex min-h-screen flex-col">
      <Header t={t} lang={lang} setLang={setLang} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home {...shared} />} />
          <Route path="/gallery" element={<Models {...shared} />} />
          <Route path="/pricing" element={<Pricing {...shared} />} />
          <Route path="/order" element={<Order {...shared} reset={() => setOrder(EMPTY_ORDER)} />} />
          <Route path="/contact" element={<About {...shared} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer t={t} />
    </div>
  );
}
