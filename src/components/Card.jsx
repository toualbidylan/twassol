import { INKS } from '../catalog';

const SAMPLE = { company: 'Votre enseigne', name: 'Nom Prénom', role: 'Votre métier', phone: '0550 00 00 00', city: 'Alger' };
const SAMPLE_AR = { company: 'اسم المحل', name: 'الاسم واللقب', role: 'المهنة', phone: '0550 00 00 00', city: 'الجزائر' };
const ARABIC = /[\u0600-\u06FF]/;

/** Carte 85×55 mm. Toutes les tailles sont en cqw : elle reste nette à toute largeur. */
export default function Card({ data, side = 'front', lang, className = '' }) {
  const { layout = 'classic', ink = 'blue', paper = 'mat-350', qr } = data;
  const v = Object.fromEntries(Object.keys(SAMPLE).map((k) => [k, data[k]?.trim() || (lang === 'ar' ? SAMPLE_AR : SAMPLE)[k]]));
  const rtl = ARABIC.test(v.name + v.company);
  const color = INKS[ink];

  return (
    <div className={`card paper-${paper} ${className}`}>
      <div dir={rtl ? 'rtl' : 'ltr'} className="card-inner" style={{ '--ink': color }}>
        {side === 'back' ? (
          <div className="c-back">
            {qr && <div className="c-qr">QR</div>}
            <p className="c-back-name">{v.company}</p>
          </div>
        ) : (
          <div className={`c-front c-${layout}`}>
            <p className="c-company">{v.company}</p>
            <div className="c-who">
              <p className="c-name">{v.name}</p>
              <p className="c-role">{v.role}</p>
            </div>
            <div className="c-contact">
              <span dir="ltr">{v.phone}</span>
              <span>{v.city}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
