import { WILAYAS } from './wilayas';

export { WILAYAS };

export const PAPERS = [
  { id: 'mat-350', base: 1000, gsm: 350 },
  { id: 'brillant-350', base: 1000, gsm: 350 },
];

// multiplicateur appliqué au prix des 100 cartes
export const QUANTITIES = { 100: 1, 200: 2, 500: 4.5, 1000: 8.5 };

export const QR_FEE = 200;
export const DELIVERY = { desk: 450, home: 650 }; // Alger (16) : gratuit

export const LAYOUTS = ['classic', 'centered', 'band', 'side'];
export const INKS = { blue: '#1b46c2', black: '#17181c', green: '#0f6b4f', red: '#8f2430' };
export const DESIGN_NEEDS = ['design', 'logo', 'pdf'];

export const paperById = (id) => PAPERS.find((p) => p.id === id) || PAPERS[0];
export const printPrice = (paperId, qty) => Math.round(paperById(paperId).base * QUANTITIES[qty]);
export const deliveryPrice = (wilaya, method) => (wilaya === '16' ? 0 : DELIVERY[method]);

export function priceOrder(o) {
  const print = printPrice(o.paper, o.quantity);
  const qr = o.qr ? QR_FEE : 0;
  const delivery = o.wilaya ? deliveryPrice(o.wilaya, o.method) : null;
  return { print, qr, delivery, total: print + qr + (delivery || 0) };
}

// Modèles : des exemples fictifs, pas des clients.
export const MODELS = [
  { id: 'avocat', layout: 'classic', ink: 'black', paper: 'mat-350', company: 'Cabinet Boudiaf', name: 'Maître S. Boudiaf', role: 'Avocat à la Cour', city: 'Sétif' },
  { id: 'dentiste', layout: 'band', ink: 'green', paper: 'brillant-350', company: 'Cabinet dentaire El Amal', name: 'Dr. Amel Khelifi', role: 'Chirurgien-dentiste', city: 'Oran' },
  { id: 'cafe', layout: 'centered', ink: 'black', paper: 'mat-350', company: 'Torréfaction Casbah', name: 'Karim Ziani', role: 'Artisan torréfacteur', city: 'Alger' },
  { id: 'archi', layout: 'side', ink: 'blue', paper: 'mat-350', company: 'Atelier Hydra', name: 'Yacine Mansouri', role: 'Architecte', city: 'Alger' },
  { id: 'arabe', layout: 'classic', ink: 'red', paper: 'mat-350', company: 'مكتب التوثيق', name: 'الأستاذة نادية تومي', role: 'موثقة', city: 'قسنطينة' },
  { id: 'boutique', layout: 'band', ink: 'blue', paper: 'brillant-350', company: 'Optique Ezzouar', name: 'Nadia Toumi', role: 'Opticienne', city: 'Bab Ezzouar' },
].map((m) => ({ phone: '0550 00 00 00', ...m }));
