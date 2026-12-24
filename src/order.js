import { TEXT, da } from './i18n';
import { MODELS, WILAYAS, priceOrder } from './catalog';

/** Accepte 05/06/07 et fixes, avec 0, +213 ou 00213, chiffres latins ou arabes. */
export function normalizePhone(raw) {
  const s = raw
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\s.\-()]/g, '')
    .replace(/^(\+|00)213/, '0');
  return /^0([5-7]\d{8}|[2-4]\d{7})$/.test(s) ? s : null;
}

export const newRef = () => `ET-${Date.now().toString(36).slice(-6).toUpperCase()}`;

/** Message envoyé à l'atelier : toujours en français, avec toutes les réponses. */
export function orderMessage(o, ref) {
  const fr = TEXT.fr;
  const price = priceOrder(o);
  const w = WILAYAS.find(([code]) => code === o.wilaya);
  return [
    `Commande ${ref}`,
    '',
    `Nom : ${o.name}`,
    `Téléphone : ${o.phone}`,
    !!o.company && `Enseigne : ${o.company}`,
    !!o.role && `Métier : ${o.role}`,
    !!o.city && `Ville sur la carte : ${o.city}`,
    '',
    `Papier : ${fr.papers[o.paper][0]}`,
    `Quantité : ${o.quantity}`,
    !!o.model && `Modèle : ${MODELS.find((m) => m.id === o.model).company}`,
    `Design : ${fr.needs[o.need]}`,
    !!o.qr && `QR code : oui${o.qrLink ? ` → ${o.qrLink}` : ''}`,
    !!o.notes && `Notes : ${o.notes}`,
    '',
    `Wilaya : ${w[0]} ${w[1]} (${o.method === 'home' ? 'à domicile' : 'stop-desk'})`,
    `Total : ${da(price.total, 'fr')} (dont livraison ${da(price.delivery, 'fr')})`,
  ]
    .filter((line) => line !== false)
    .filter((line, i, all) => line !== '' || all[i - 1] !== '')
    .join('\n');
}

/** Envoi optionnel vers un webhook (voir README). true seulement si le serveur a répondu OK. */
export async function sendToWebhook(order, ref, message) {
  const url = import.meta.env.VITE_ORDER_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref, message, ...order, total: priceOrder(order).total }),
      signal: AbortSignal.timeout?.(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
