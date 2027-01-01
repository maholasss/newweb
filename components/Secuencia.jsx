'use client';
import { useEffect, useRef, useState } from 'react';

// Seis fotos de un mismo giro de pelo. Al bajar pasan como fotogramas y ella se mueve;
// a la vez avanza su historia. Sin JS o con movimiento reducido se ve la primera foto y todo el texto.
const FOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/fotos/pelo-${n}`);
const VUELTAS = 3;

export default function Secuencia({ titulo, momentos }) {
  const ref = useRef(null);
  const [foto, setFoto] = useState(0);
  const [momento, setMomento] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    const medir = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / total));
      setFoto(Math.floor(p * FOTOS.length * VUELTAS) % FOTOS.length);
      setMomento(Math.floor(p * momentos.length));
    };
    medir();
    window.addEventListener('scroll', medir, { passive: true });
    window.addEventListener('resize', medir);
    return () => { window.removeEventListener('scroll', medir); window.removeEventListener('resize', medir); };
  }, [momentos.length]);

  return (
    <section className="seq" ref={ref}>
      <div className="seq-fija">
        <div className="seq-fotos">
          {FOTOS.map((f, i) => (
            <img key={f} src={`${f}-640.avif`} srcSet={`${f}-640.avif 640w, ${f}.avif 1333w`} sizes="(max-width: 820px) 100vw, 50vw" alt={i ? '' : 'Mahola en movimiento'} className={i === foto ? 'on' : ''} decoding="async" />
          ))}
        </div>
        <div className="seq-texto">
          <h2 className="h2">{titulo}</h2>
          <ol>
            {momentos.map(([h, p], i) => (
              <li key={h} className={i === momento ? 'on' : ''}><b>{h}</b><p>{p}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
