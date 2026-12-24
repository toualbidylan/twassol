import { useEffect, useRef } from 'react';
import Card from './Card';

/**
 * La carte en 3D, en CSS pur : on la fait tourner au doigt ou à la souris,
 * elle suit le pointeur et flotte au repos. Recto et verso restent du vrai texte.
 */
export default function Card3D({ data, lang, side = 'front', onSide, label, depth = 14, className = '' }) {
  const stage = useRef(null);
  const body = useRef(null);
  const s = useRef({ x: 30, y: -24, turn: 0, hx: 0, hy: 0, drag: null, visible: true });

  // Le bouton recto/verso vise la face demandée par le plus court chemin.
  useEffect(() => {
    const st = s.current;
    const want = side === 'back' ? 180 : 0;
    st.turn += ((((want - st.turn) % 360) + 540) % 360) - 180;
  }, [side]);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watch = new IntersectionObserver(([e]) => (s.current.visible = e.isIntersecting));
    watch.observe(stage.current);
    let frame;
    const tick = (ms) => {
      frame = requestAnimationFrame(tick);
      const st = s.current;
      if (!st.visible) return;
      const t = ms / 1000;
      const sway = still || st.drag ? 0 : 1;
      const ty = st.turn + st.hx * 24 + sway * (Math.sin(t * 0.6) * 9 - 20);
      const tx = -st.hy * 18 + sway * (Math.cos(t * 0.8) * 3) + 28;
      const ease = still ? 1 : 0.09;
      if (!st.drag) {
        st.y += (ty - st.y) * ease;
        st.x += (tx - st.x) * ease;
      }
      body.current.style.transform = `rotateX(${st.x}deg) rotateY(${st.y}deg) rotateZ(-7deg)`;
      body.current.style.setProperty('--shine', `${50 + Math.sin((st.y * Math.PI) / 180) * 90}%`);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
    };
  }, []);

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.drag = { px: e.clientX, py: e.clientY, x: s.current.x, y: s.current.y, moved: false };
  };

  const move = (e) => {
    const st = s.current;
    if (st.drag) {
      const dx = e.clientX - st.drag.px;
      const dy = e.clientY - st.drag.py;
      if (Math.abs(dx) + Math.abs(dy) > 6) st.drag.moved = true;
      st.y = st.drag.y + dx * 0.6;
      st.x = Math.max(-40, Math.min(55, st.drag.x - dy * 0.3));
    } else if (e.pointerType === 'mouse') {
      const r = e.currentTarget.getBoundingClientRect();
      st.hx = (e.clientX - r.left) / r.width - 0.5;
      st.hy = (e.clientY - r.top) / r.height - 0.5;
    }
  };

  // Au lâcher, la carte se pose sur la face la plus proche. Un simple toucher la retourne.
  const up = () => {
    const st = s.current;
    if (!st.drag) return;
    st.turn = st.drag.moved ? Math.round(st.y / 180) * 180 : st.turn + 180;
    st.drag = null;
    onSide?.(Math.abs(st.turn / 180) % 2 ? 'back' : 'front');
  };

  return (
    <div
      ref={stage}
      role="button"
      tabIndex={0}
      aria-label={label}
      className={`stage ${className}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={() => (s.current.drag = null)}
      onPointerLeave={() => Object.assign(s.current, { hx: 0, hy: 0 })}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        s.current.turn += 180;
        onSide?.(Math.abs(s.current.turn / 180) % 2 ? 'back' : 'front');
      }}
    >
      <div ref={body} className="body3d">
        {/* la pile : une tranche tous les 2 px, plus épaisse quand la quantité monte */}
        {Array.from({ length: depth }, (_, i) => (
          <span key={i} className={`edge ${i % 2 ? 'edge-alt' : ''}`} style={{ transform: `translateZ(${depth - 1 - i * 2}px)` }} />
        ))}
        {['front', 'back'].map((face) => (
          <div key={face} className={`face face-${face}`}
            style={{ transform: face === 'front' ? `translateZ(${depth}px)` : `rotateY(180deg) translateZ(${depth}px)` }}>
            <Card data={data} lang={lang} side={face} />
            <span className={`shine ${data.paper === 'brillant-350' ? 'shine-gloss' : ''}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
