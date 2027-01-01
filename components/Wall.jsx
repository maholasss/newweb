'use client';
import { useState } from 'react';
import { CLIENTES, CATS } from '@/lib/brands';
import { T } from '@/lib/site';
import { Tile } from './ui';

// Pared de marcas: cada portada lleva a la página de esa marca
export default function Wall({ lang }) {
  const t = T[lang];
  const [cat, setCat] = useState('all');
  const list = cat === 'all' ? CLIENTES : CLIENTES.filter((b) => b.cat === cat);
  const cats = Object.keys(CATS).filter((c) => CLIENTES.some((b) => b.cat === c));

  return (
    <>
      <div className="filters" role="group" aria-label={t.filtersH}>
        <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{t.all}</button>
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{CATS[c][lang]}</button>
        ))}
      </div>
      <div className="wall">
        {list.map((b) => <Tile key={b.slug} b={b} lang={lang} />)}
      </div>
    </>
  );
}
