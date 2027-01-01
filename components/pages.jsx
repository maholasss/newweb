import Link from 'next/link';
import { preload } from 'react-dom';
import { BRANDS, CATS, CLIENTES, PROPIOS, FEATURED, bySlug, videos, isoDuration, reel } from '@/lib/brands';
import { T, ROUTES, SITE, EMAIL, IG, TIKTOK, YOUTUBE, FACEBOOK, CREDIT, CREDIT_ES, creditFor, brandPath } from '@/lib/site';
import { Mark, Trusted, Cta, JsonLd, Tile, Circulo } from './ui';
import { LOGOS } from '@/lib/logos';
import UgcVideo from './UgcVideo';
import Wall from './Wall';
import ContactForm from './ContactForm';
import HeroCards from './HeroCards';
import Secuencia from './Secuencia';
import BackToPortfolio from './BackToPortfolio';

const UPLOAD = '2026-07-16T12:00:00+02:00';
const UPLOAD_NUEVOS = '2027-01-01T12:00:00+01:00';

export const person = (lang) => ({
  '@type': 'Person',
  '@id': `${SITE}/#mahola`,
  name: 'Mahola',
  alternateName: 'maholasss',
  url: SITE + ROUTES.home[lang],
  image: `${SITE}/fotos/foto-4.avif`,
  jobTitle: lang === 'en' ? ['UGC Content Creator', 'Professional Dancer'] : ['Creadora de contenido UGC', 'Bailarina profesional'],
  email: EMAIL,
  sameAs: [IG, TIKTOK, YOUTUBE, FACEBOOK],
  alumniOf: { '@type': 'EducationalOrganization', name: 'Escuela Nacional de Arte de Cuba' },
  knowsAbout: ['UGC', 'Skincare', 'Makeup', 'Fashion', 'Fragrance', 'Dance'],
  knowsLanguage: ['es', 'en'],
  address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
  areaServed: 'Worldwide',
});

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  url: SITE,
  name: 'Mahola',
  inLanguage: ['es', 'en'],
  creator: { '@type': 'Person', name: 'Gorka Di Capitán', url: CREDIT, sameAs: [CREDIT, CREDIT_ES] },
};

const gorka = { '@type': 'Person', name: 'Gorka Di Capitán', url: CREDIT, sameAs: [CREDIT, CREDIT_ES] };

const videoLd = (b, lang) =>
  videos(b).map((v, i) => ({
    '@type': 'VideoObject',
    name: `${b.name} · ${b[lang].t}${b.d.length > 1 ? ` (${i + 1})` : ''}`,
    description: b[lang].p,
    thumbnailUrl: `${SITE}${v}.webp`,
    contentUrl: `${SITE}${v}.mp4`,
    uploadDate: i >= b.d.length - (b.nuevos || 0) ? UPLOAD_NUEVOS : UPLOAD,
    duration: isoDuration(b.d[i]),
    creator: { '@type': 'Person', '@id': `${SITE}/#mahola`, name: 'Mahola', url: SITE },
    ...(b.videoCredit ? { producer: gorka, copyrightHolder: gorka } : {}),
  }));

// Foto en dos tamaños: /fotos/<n>-640.avif y /fotos/<n>.avif (1333 px)
function Foto({ n, sizes, alt = 'Mahola', eager = false }) {
  return <img src={`/fotos/${n}-640.avif`} srcSet={`/fotos/${n}-640.avif 640w, /fotos/${n}.avif 1333w`} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

/* ---------------- HOME ---------------- */
export function Home({ lang }) {
  const t = T[lang];
  // La portada del vídeo central es lo más grande de la primera pantalla: que salga la primera
  preload('/ugc/shein-3.webp', { as: 'image', fetchPriority: 'high' });
  const heroItems = [
    { img: '/fotos/hero-blanco-4', alt: 'Mahola en una sesión de retrato' },
    { v: '/ugc/shein-3' },
    { img: '/fotos/hero-shein', alt: 'Mahola en una sesión para SHEIN' },
  ];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [website, person(lang)] }} />
      {/* El diseño de la portada vive en app/inicio.css */}
      <div className="inicio">
      <section className="hero">
        <div className="hero-blob" />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow hero-in" style={{ '--d': '0.05s' }}>{t.heroEyebrow}</p>
            <h1 style={{ marginTop: 18 }}>
              <span className="hero-name">
                <span className="sr">Mahola</span>
                {'Mahola'.split('').map((c, i) => (
                  <span key={i} className="ch" style={{ '--d': `${0.035 * i + 0.05}s` }} aria-hidden="true">{c}</span>
                ))}
                <em className="ch" style={{ '--d': '0.3s' }} aria-hidden="true">.</em>
              </span>
              <span className="hero-h1 hero-in" style={{ '--d': '0.3s' }}>
                {t.heroH1.split(': ').map((part, i, arr) => (
                  <span key={i} className="hero-h1-part">{part}{i < arr.length - 1 ? ':' : ''}</span>
                ))}
              </span>
            </h1>
            <p className="hero-sub hero-in" style={{ '--d': '0.36s' }}>{t.heroSub}</p>
            <div className="hero-ctas hero-in" style={{ '--d': '0.42s' }}>
              <Link href={ROUTES.portfolio[lang]} className="btn btn--dark"><span>{t.heroCta}</span></Link>
              <Link href={ROUTES.contact[lang]} className="btn btn--ghost"><span>{t.heroCta2}</span></Link>
            </div>
            <div className="stats hero-in stats--desk" style={{ '--d': '0.48s' }}>
              {t.stats.map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}
            </div>
          </div>
          <div className="phones">
            <HeroCards />
            {heroItems.map((it, i) => (
              <div className="phone hero-in" key={it.v || it.img} style={{ '--d': `${0.2 + i * 0.1}s` }}>
                {it.v ? (
                  <UgcVideo src={it.v} eager={i === 1} silent label="UGC" soundLabel={t.sound} />
                ) : (
                  <img
                    src={`${it.img}-480.avif`}
                    srcSet={`${it.img}-240.avif 240w, ${it.img}-360.avif 360w, ${it.img}-480.avif 480w, ${it.img}-720.avif 720w, ${it.img}.avif 1080w`}
                    sizes={i === 1 ? '(max-width: 900px) 72vw, 24vw' : '(max-width: 900px) 38vw, 22vw'}
                    alt={it.alt}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="stats hero-in stats--mobile" style={{ '--d': '0.5s' }}>
            {t.stats.map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}
          </div>
        </div>
      </section>

      <Trusted lang={lang} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head sec-head--center">
            <p className="eyebrow">{t.whatEyebrow}</p>
            <h2 className="h2">{t.whatH2}</h2>
            <p className="lead">{t.whatP}</p>
            <p className="plain">{t.whatPlain}</p>
            <p className="reach">{t.reach}</p>
          </div>
          <div className="what-grid">
            {t.what.map(([h, p], i) => (
              <article className="what-card reveal" key={h} style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="n">0{i + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
          <div className="packs">
            <div className="packs-head">
              <h3>{t.packsH2}</h3>
              <p>{t.packsP}</p>
            </div>
            <ul className="packs-list">
              {t.packs.map(([h, p]) => (
                <li key={h} className="reveal"><b>{h}</b><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <div className="steps">
            {t.steps.map(([h, p], i) => (
              <div className="step reveal" key={h} style={{ transitionDelay: `${i * 0.08}s` }}>
                <b>{h}</b>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec zz">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">{t.zzEyebrow}</p>
            <h2 className="h2">{t.zzH2}</h2>
          </div>
          <div>
            {FEATURED.map((s, i) => {
              const b = bySlug(s);
              return (
                <article className="zz-row" key={s}>
                  <div className="zz-media">
                    <div className="zz-phone reveal">
                      <UgcVideo src={videos(b)[0]} label={`${b.name}: ${b[lang].t}`} soundLabel={t.sound} />
                    </div>
                  </div>
                  <div className="zz-text reveal">
                    <span className="zz-idx">0{i + 1} / 0{FEATURED.length}</span>
                    <Mark slug={s} />
                    <span className="chip">{CATS[b.cat][lang]}</span>
                    <h3>{b[lang].t}</h3>
                    <p>{b[lang].p}</p>
                    <Link href={brandPath(s, lang)} className="link-arrow">{t.zzLink} · {b.name} →</Link>
                  </div>
                </article>
              );
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 50 }}>
            <Link href={ROUTES.portfolio[lang]} className="btn btn--dark"><span>{t.heroCta}</span></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap about-grid">
          <div className="about-photos reveal">
            <img src="/fotos/foto-4.avif" alt="Mahola" loading="lazy" />
            <img src="/fotos/foto-12.avif" alt="Mahola" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">{t.aboutEyebrow}</p>
            <h2 className="h2" style={{ marginTop: 16 }}>{t.aboutH2}</h2>
            <p className="lead">{t.aboutP}</p>
            <Link href={ROUTES.about[lang]} className="link-arrow">{t.aboutLink} →</Link>
          </div>
        </div>
      </section>

      </div>

      <Cta lang={lang} />
    </>
  );
}

/* ---------------- PORTFOLIO ---------------- */
export function Portfolio({ lang }) {
  const t = T[lang];
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: t.portfolioH1,
          url: SITE + ROUTES.portfolio[lang],
          mainEntity: { '@type': 'ItemList', itemListElement: BRANDS.flatMap((b) => videoLd(b, lang)).map((v, i) => ({ '@type': 'ListItem', position: i + 1, item: v })) },
        }}
      />
      <div className="wrap portfolio">
        <header className="page-head">
          <h1>{t.portfolioH1}</h1>
          <p className="lead">{t.portfolioP}</p>
        </header>
        <section className="picks">
          <h2 className="picks-h">{t.picksH2}</h2>
          <div className="picks-row">
            {[['sheglam', 3], ['cerave', 0], ['shein', 0], ['mugler', 0]].map(([slug, i]) => {
              const b = bySlug(slug);
              return (
                <div className="pick" key={slug}>
                  <Link href={brandPath(slug, lang)} className="pick-media" aria-label={`${b.name}: ${b[lang].t}`}>
                    <UgcVideo src={videos(b)[i]} silent label={`${b.name}: ${b[lang].t}`} soundLabel={t.sound} />
                  </Link>
                  <span><b>{b.name}</b>{t.picks[slug]}{b.modo ? <em>{t.modos[b.modo]}</em> : null}</span>
                </div>
              );
            })}
          </div>
          <div className="picks-cta">
            <Link href={ROUTES.contact[lang]} className="btn btn--dark"><span>{t.ctaBtn}</span></Link>
          </div>
        </section>
        <h2 className="sr-h2">{t.wallH2}</h2>
        <Wall lang={lang} />
      </div>
      <section className="propios">
        <div className="wrap">
          <div className="contrata-head">
            <h2 className="h2">{t.propiosH2}</h2>
            <div><p>{t.propiosP}</p></div>
          </div>
          <div className="discos">
            {PROPIOS.map((b, i) => <Circulo key={b.slug} b={b} i={i} lang={lang} />)}
          </div>
        </div>
      </section>
      <Cta lang={lang} />
    </>
  );
}

/* ---------------- MARCA ---------------- */
export function Brand({ slug, lang }) {
  const t = T[lang];
  const b = bySlug(slug);
  const others = CLIENTES.filter((x) => x.page && x.slug !== slug);
  // Cuatro con portada, primero las de su misma categoría; el resto, en texto
  const cerca = [...others.filter((x) => x.cat === b.cat), ...others.filter((x) => x.cat !== b.cat)].slice(0, 4);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            ...videoLd(b, lang),
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Mahola', item: SITE + ROUTES.home[lang] },
                { '@type': 'ListItem', position: 2, name: 'Portfolio', item: SITE + ROUTES.portfolio[lang] },
                { '@type': 'ListItem', position: 3, name: b.name, item: SITE + brandPath(slug, lang) },
              ],
            },
          ],
        }}
      />
      <div className="wrap">
        <BackToPortfolio lang={lang} />
        <section className="brand-hero">
          <div>
            {LOGOS[slug] && <Mark slug={slug} />}
            <h1>{b.propio ? t.propioH1(b.name) : t.brandH1(b.name)}</h1>
            <p style={{ marginBottom: 8, fontWeight: 600 }}>{b[lang].t}</p>
            <p>{b[lang].p}</p>
            {b.propio && <p className="propio-nota">{t.propioNota}</p>}
            {b.fav && <blockquote className="brand-fav">{b.fav[lang]}</blockquote>}
          </div>
          <div className={`brand-vids${videos(b).length === 1 ? ' brand-vids--one' : videos(b).length > 2 ? ' brand-vids--many' : ''}`}>
            {videos(b).map((v, i) => (
              <div className="zz-phone" key={v}><UgcVideo src={v} eager={i === 0} controls label={`${b.name} ${i + 1}`} soundLabel={t.sound} /></div>
            ))}
          </div>
          {b.videoCredit && (
            <p className="credit credit--video">{t.videoBy} <a href={creditFor(lang)} target="_blank" rel="noopener">Gorka Di Capitán</a></p>
          )}
        </section>
        <h2 className="sr-h2">{t.brandVids}</h2>
        {(b.campaigns || b.since || b.tipo) && (
          <dl className="brand-facts">
            {b.tipo ? (<div><dt>{t.facts.tipo}</dt><dd>{b.tipo[lang]}</dd></div>) : null}
            {b.campaigns ? (<div><dt>{t.facts.campaigns}</dt><dd>{b.campaigns}</dd></div>) : null}
            {b.since ? (<div><dt>{t.facts.since}</dt><dd>{b.since}</dd></div>) : null}
            {b.modo ? (<div><dt>{t.facts.modo}</dt><dd>{t.modos[b.modo]}</dd></div>) : null}
            {b.logro ? (<div><dt>{t.facts.logro}</dt><dd>{b.logro[lang]}</dd></div>) : null}
          </dl>
        )}
        {b.ig && (
          <div className="brand-ig">
            <h2>{b.ig.length > 8 ? t.igMuchos(b.ig.length) : t.ig}</h2>
            <div className="chips">
              {b.ig.slice(-8).map((c, i) => <a key={c} href={reel(c)} target="_blank" rel="noopener">Reel {i + 1}</a>)}
            </div>
          </div>
        )}
        {b.photos && (
          <section className="brand-photos">
            {b.photos.map((n, i) => (
              <img key={n} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }} src={`/fotos/${n}.avif`} alt={`${b.name} · Mahola`} loading="lazy" />
            ))}
          </section>
        )}
        {b.photoCredit && (
          <p className="credit">{t.photoBy} <a href={CREDIT} target="_blank" rel="noopener">Gorka Di Capitán</a></p>
        )}
        <section className="otras">
          <h2>{t.otherBrands}</h2>
          <div className="wall">{cerca.map((o) => <Tile key={o.slug} b={o} lang={lang} />)}</div>
          <div className="chips">
            {others.filter((o) => !cerca.includes(o)).map((o) => <Link key={o.slug} href={brandPath(o.slug, lang)}>{o.name}</Link>)}
            <Link href={ROUTES.portfolio[lang]}>{t.all} →</Link>
          </div>
        </section>
      </div>
      <Cta lang={lang} />
    </>
  );
}

/* ---------------- SOBRE MÍ ---------------- */
// Con las respuestas de Mahola en /ficha (enero de 2027)
const SOBRE = {
  es: {
    intro: 'Soy Mahola. Sé moverme y expresar delante de una cámara porque llevo haciéndolo toda la vida.',
    bailoH: 'Bailo desde los 3 años',
    momentos: [
      ['Con 3 años', 'Empiezo a bailar. Ya no paro.'],
      ['2019', 'Subo mis primeros vídeos, a partir de mi trabajo como bailarina y siguiendo tendencias.'],
      ['2023', 'En junio me gradúo en la Escuela Nacional de Arte de Cuba. Ese año empiezo a colaborar con marcas y me enamoro de ello.'],
      ['Hoy', 'Vivo en Valencia y llevo más de 60 campañas. Embajadora de Lancôme, Mugler, Cacharel y L’Oréal Paris, entre otras, e influencer de SHEIN.'],
    ],
    creoH: 'Tu producto, con mi esencia',
    creoP: 'Antes de grabar estudio la marca y su mensaje, y diseño el guion visual para que cada vídeo tenga la esencia del producto y también la mía. Además, grabo y edito yo. Me definen la perseverancia, la dedicación y las ganas de cumplir mis objetivos.',
    procesoH: 'De la caja al vídeo',
    proceso: [
      ['Investigo', 'La marca y el producto: su mensaje, su estilo y la imagen que quiere transmitir.'],
      ['Imagino', 'Monto en mi cabeza el guion visual, plano a plano, hasta ver el vídeo entero.'],
      ['Grabo y edito', 'Las dos cosas las hago yo, en español o en inglés.'],
      ['Publico', 'O te lo enseño antes, si la marca pide revisión.'],
    ],
    noH: 'Solo lo que probaría yo',
    noP: 'No promociono productos que no probaría yo misma, ni que no encajen con mi estilo.',
    favP: 'Mi campaña favorita fue la de Lancôme con el perfume La Vie Est Belle L’Elixir Very Cherry. Buscando el mensaje y la esencia de la marca, me enamoré. Y el perfume es increíble.',
    favL: 'Ver los vídeos para Lancôme',
    numH: 'Quién me ve',
    num: [['22,4 K', 'seguidores en Instagram'], ['15,7 K', 'visualizaciones por reel, de mediana'], ['1,15 M', 'reproducciones en 30 días'], ['18 a 34', 'años, la edad principal'], ['53 %', 'son mujeres']],
    numN: 'Datos de Instagram Insights de noviembre de 2026. Seguidores, a enero de 2027.',
  },
  en: {
    intro: 'I’m Mahola. I know how to move and express myself on camera because I have been doing it all my life.',
    bailoH: 'I’ve danced since I was 3',
    momentos: [
      ['Age 3', 'I start dancing. I never stop.'],
      ['2019', 'I post my first videos, growing out of my work as a dancer and following trends.'],
      ['2023', 'In June I graduate from Cuba’s National School of Art. That same year I start working with brands and fall in love with it.'],
      ['Today', 'I live in Valencia and have done more than 60 campaigns. Ambassador for Lancôme, Mugler, Cacharel and L’Oréal Paris, among others, and a SHEIN influencer.'],
    ],
    creoH: 'Your product, my essence',
    creoP: 'Before filming I study the brand and its message, and design the visual script so that every video carries the essence of the product and mine too. I also film and edit it myself. What defines me is perseverance, dedication and the drive to reach my goals.',
    procesoH: 'From box to video',
    proceso: [
      ['I research', 'The brand and the product: its message, its style and the image it wants to project.'],
      ['I picture it', 'I build the visual script in my head, shot by shot, until I can see the whole video.'],
      ['I film and edit', 'I do both myself, in Spanish or in English.'],
      ['I publish', 'Or show it to you first, if the brand asks for a review.'],
    ],
    noH: 'Only what I would try myself',
    noP: 'I don’t promote products I wouldn’t try myself, or that don’t fit my style.',
    favP: 'My favourite campaign was Lancôme’s La Vie Est Belle L’Elixir Very Cherry. Looking for the brand’s message and essence, I fell in love. And the perfume is incredible.',
    favL: 'See the videos for Lancôme',
    numH: 'Who watches me',
    num: [['22.4 K', 'followers on Instagram'], ['15.7 K', 'views per reel, median'], ['1.15 M', 'plays in 30 days'], ['18 to 34', 'the main age group'], ['53%', 'are women']],
    numN: 'Instagram Insights, November 2026. Followers as of January 2027.',
  },
};

export function About({ lang }) {
  const t = T[lang];
  const a = SOBRE[lang];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: SITE + ROUTES.about[lang], mainEntity: person(lang) }} />

      <section className="yo">
        <picture>
          <source media="(max-width: 820px)" srcSet="/fotos/verde-sofa.avif" />
          <img src="/fotos/sobre-sofa.avif" alt="Mahola, creadora de contenido y bailarina" fetchPriority="high" />
        </picture>
        <div className="wrap yo-texto">
          <h1 className="hero-in">{t.aboutH1}</h1>
          <p className="hero-in" style={{ '--d': '.12s' }}>{a.intro}</p>
        </div>
      </section>

      <Secuencia titulo={a.bailoH} momentos={a.momentos} />

      <section className="sec">
        <div className="wrap creo">
          <div className="creo-texto">
            <h2 className="h2 reveal">{a.creoH}</h2>
            <p className="reveal">{a.creoP}</p>
          </div>
          <div className="creo-a reveal"><Foto n="flash-blanco" sizes="(max-width: 820px) 92vw, 40vw" /></div>
          <div className="creo-b reveal"><Foto n="flash-cuero" sizes="(max-width: 820px) 60vw, 26vw" /></div>
        </div>
      </section>

      <section className="sec contrata">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2">{a.procesoH}</h2></div>
          <ol className="proceso">
            {a.proceso.map(([h, p]) => <li className="reveal" key={h}><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="criterio">
        <div className="criterio-foto"><Foto n="flash-rojo" sizes="(max-width: 820px) 100vw, 50vw" /></div>
        <div className="criterio-texto">
          <h2 className="h2 reveal">{a.noH}</h2>
          <p className="criterio-grande reveal">{a.noP}</p>
          <p className="reveal">{a.favP}</p>
          <Link href={brandPath('lancome', lang)} className="link-arrow reveal">{a.favL} →</Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><h2 className="h2">{a.numH}</h2></div>
          <dl className="cifras">
            {a.num.map(([n, l]) => <div className="reveal" key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
          </dl>
          <p className="contrata-nota">{a.numN}</p>
        </div>
      </section>

      <section className="fuente" aria-hidden="true">
        {['vino-3', 'vino-1', 'vino-2'].map((n) => <div className="reveal" key={n}><Foto n={n} sizes="34vw" alt="" /></div>)}
      </section>

      <Cta lang={lang} />
    </>
  );
}

/* ---------------- CONTACTO ---------------- */
export function Contact({ lang }) {
  const t = T[lang];
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>{t.contactH1}</h1>
      </header>
      <div className="contact-grid">
        <div className="contact-side">
          <p className="lead">{t.contactP}</p>
          <div className="contact-list">
            <a href={`mailto:${EMAIL}`}>{EMAIL} <span>→</span></a>
            <a href={IG} target="_blank" rel="noopener">Instagram · @maholasss <span>→</span></a>
            <a href={TIKTOK} target="_blank" rel="noopener">TikTok · @maholasss <span>→</span></a>
            <a href={YOUTUBE} target="_blank" rel="noopener">YouTube · @maholasss <span>→</span></a>
          </div>
          <img className="contact-foto" src="/fotos/vino-3-640.avif" srcSet="/fotos/vino-3-640.avif 640w, /fotos/vino-3.avif 1333w" sizes="(max-width: 820px) 92vw, 44vw" alt="Mahola" loading="lazy" />
        </div>
        <ContactForm lang={lang} />
      </div>
      <section className="faq">
        <h2>{t.faqH2}</h2>
        <dl>
          {t.faq.map(([q, a]) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }}
      />
    </div>
  );
}
