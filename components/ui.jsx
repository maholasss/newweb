import Link from 'next/link';
import { CLIENTES, CATS, bySlug } from '@/lib/brands';
import { LOGOS } from '@/lib/logos';
import { T, ROUTES, EMAIL, brandPath, IG, TIKTOK, YOUTUBE, FACEBOOK, CREDIT, CREDIT_ES, CREDIT_IG } from '@/lib/site';
import MobileMenu from './MobileMenu';
import BackToPortfolio from './BackToPortfolio';
import LangSwitch from './LangSwitch';

// Logo de marca: SVG/PNG si lo tenemos, si no el nombre en serif
export function Mark({ slug }) {
  const b = bySlug(slug);
  const file = LOGOS[slug];
  if (file) {
    return (
      <span className="mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/logos/${file}`} alt={b.name} loading="lazy" />
      </span>
    );
  }
  return <span className="mark mark--text">{b.name}</span>;
}

export function Header({ lang, other }) {
  const t = T[lang].nav;
  const r = (k) => ROUTES[k][lang];
  const links = (
    <>
      <Link href={r('portfolio')}>{t.portfolio}</Link>
      <Link href={r('about')}>{t.about}</Link>
      <Link href={r('contact')}>{t.contact}</Link>
      <LangSwitch lang={lang} other={other} />
      <Link href={r('contact')} className="btn btn--dark"><span>{t.cta}</span></Link>
    </>
  );
  const big = [
    [r('home'), lang === 'en' ? 'Home' : 'Inicio'],
    [r('portfolio'), t.portfolio],
    [r('about'), t.about],
    [r('contact'), t.contact],
  ];
  return (
    <header className="hdr">
      <div className="wrap">
        <Link href={r('home')} className="logo">Mahola</Link>
        <nav className="nav">{links}</nav>
        <MobileMenu items={big} lang={lang} other={other} otherLabel={t.otherLabel} />
      </div>
    </header>
  );
}

export function Footer({ lang }) {
  const t = T[lang];
  const r = (k) => ROUTES[k][lang];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Link href={r('home')} className="logo">Mahola</Link>
            <p>{t.footer.tagline}</p>
          </div>
          <div className="foot-links">
            <div>
              <Link href={r('portfolio')}>{t.nav.portfolio}</Link>
              <Link href={r('about')}>{t.nav.about}</Link>
              <Link href={r('contact')}>{t.nav.contact}</Link>
            </div>
            <div>
              <a href={IG} target="_blank" rel="noopener">Instagram · @maholasss</a>
              <a href={TIKTOK} target="_blank" rel="noopener">TikTok · @maholasss</a>
              <a href={YOUTUBE} target="_blank" rel="noopener">YouTube · @maholasss</a>
              <a href={FACEBOOK} target="_blank" rel="noopener">Facebook</a>
              <a href={`mailto:${EMAIL}`}>Email</a>
            </div>
          </div>
        </div>
        <div className="foot-end">
          <span>© {new Date().getFullYear()} Mahola · {t.footer.rights}</span>
          <span><Link href={lang === 'en' ? '/en/privacy' : '/privacidad'}>{lang === 'en' ? 'Privacy' : 'Privacidad'}</Link> · {t.footer.by} <a href={CREDIT_IG} target="_blank" rel="noopener">Gorka Di Capitán</a> (<a href={CREDIT_ES} hreflang="es" target="_blank" rel="noopener">{lang === 'en' ? 'Spain' : 'España'}</a> · <a href={CREDIT} hreflang="en-GB" target="_blank" rel="noopener">UK</a>)</span>
        </div>
      </div>
    </footer>
  );
}

export function Trusted({ lang }) {
  // Dos listas idénticas seguidas: al desplazar media cinta, encaja sin hueco
  const list = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {CLIENTES.map((b) => (
        <li key={b.slug}><Mark slug={b.slug} /></li>
      ))}
    </ul>
  );
  return (
    <section className="trusted" aria-label={T[lang].trusted}>
      <p>{T[lang].trusted}</p>
      <div className="marquee-mask">
        <div className="marquee">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  );
}

export function Cta({ lang }) {
  const t = T[lang];
  return (
    <section className="cta">
      <div className="wrap">
        <h2 className="h2">{t.ctaH2}</h2>
        <p>{t.ctaP}</p>
        <div className="cta-fila">
          <Link href={ROUTES.contact[lang]} className="btn"><span>{t.ctaBtn}</span></Link>
          <a className="cta-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </section>
  );
}

// Tonos de los círculos del portfolio
const TINTS = ['#f0dad5', '#f3ebe6', '#e8b4ac', '#f7e7e2', '#eddcd6', '#f3d9d3'];

// Marca en el portfolio: un círculo con su logo
export function Circulo({ b, i, lang }) {
  const t = T[lang];
  return (
    <Link href={brandPath(b.slug, lang)} className="disco" style={{ '--tint': TINTS[i % TINTS.length] }} aria-label={`${b.name}: ${b[lang].t}`}>
      <span className="disco-fondo"><Mark slug={b.slug} /></span>
      <span className="disco-name">{b.name}</span>
      <span className="disco-cat">{CATS[b.cat][lang]} · {b.d.length} {b.d.length > 1 ? t.videos : t.video}</span>
    </Link>
  );
}

// Ficha de marca con foto (otras marcas): la portada de su primer vídeo y el nombre
export function Tile({ b, lang }) {
  const t = T[lang];
  return (
    <Link href={brandPath(b.slug, lang)} className="tile">
      <span className="tile-foto"><img src={`/ugc/${b.slug}-1.webp`} alt="" loading="lazy" /></span>
      <span className="tile-name">{b.name}</span>
      <span className="tile-cat">{CATS[b.cat][lang]}, {b.d.length} {b.d.length > 1 ? t.videos : t.video}</span>
    </Link>
  );
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Shell({ lang, other, children }) {
  return (
    <>
      <Header lang={lang} other={other} />
      <main>{children}</main>
      <Footer lang={lang} />
    </>
  );
}
