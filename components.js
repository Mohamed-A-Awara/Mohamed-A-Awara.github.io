import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'https://esm.sh/framer-motion@11.11.17?deps=react@18.3.1,react-dom@18.3.1';
import htm from 'https://esm.sh/htm@3.1.1';
import { useApp } from './context.js';
import { profile } from './data.js';

export const html = htm.bind(React.createElement);

/* ---------------- icons ---------------- */

const svg = (props, children) =>
  html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ...${props}>${children}</svg>`;

export const Icon = {
  arrow: (p) => svg(p, html`<path d="M5 12h14M13 6l6 6-6 6" />`),
  upRight: (p) => svg(p, html`<path d="M7 17 17 7M8 7h9v9" />`),
  github: (p) =>
    svg(p, html`<path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 4.5-1.4 4.5-5a4 4 0 0 0-1.1-2.8 3.7 3.7 0 0 0-.1-2.8s-1.2-.3-3.8 1.4a9.4 9.4 0 0 0-5 0C6.4 3.3 5.2 3.6 5.2 3.6a3.7 3.7 0 0 0-.1 2.8A4 4 0 0 0 4 9.2c0 3.6 1.7 4.7 4.5 5-.6.6-.6 1.2-.5 2V21" />`),
  linkedin: (p) =>
    svg(p, html`<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />`),
  mail: (p) => svg(p, html`<rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" />`),
  sun: (p) => svg(p, html`<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />`),
  moon: (p) => svg(p, html`<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />`),
  menu: (p) => svg(p, html`<path d="M4 7h16M4 12h16M4 17h16" />`),
  close: (p) => svg(p, html`<path d="M6 6l12 12M18 6 6 18" />`),
  globe: (p) => svg(p, html`<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />`),
  code: (p) => svg(p, html`<path d="m8 6-6 6 6 6M16 6l6 6-6 6" />`),
  layers: (p) => svg(p, html`<path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />`),
};

/* ---------------- motion helpers ---------------- */

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) {
      setShown(true);
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return html`<${motion.div}
    ref=${ref}
    className=${className}
    initial=${false}
    animate=${{ opacity: shown ? 1 : 0, y: shown ? 0 : y }}
    transition=${{ duration: 0.65, delay, ease: [0.22, 0.61, 0.36, 1] }}
  >${children}<//>`;
}

export function TiltCard({ children }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const ref = useRef(null);

  const move = (e) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    ry.set((px - 0.5) * 7);
    rx.set(-(py - 0.5) * 7);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return html`<div className="card-wrap" ref=${ref} onMouseMove=${move} onMouseLeave=${leave}>
    <${motion.div}
      className="card"
      style=${{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
    >${children}<//>
  </div>`;
}

/* ---------------- header ---------------- */

function NavLinks({ onNavigate }) {
  const { t } = useApp();
  const items = [
    ['#about', t.nav.about],
    ['#work', t.nav.work],
    ['#experience', t.nav.experience],
    ['#skills', t.nav.skills],
    ['#contact', t.nav.contact],
  ];
  return html`<${React.Fragment}>
    ${items.map(
      ([href, label]) => html`<a key=${href} className="nav__link" href=${href} onClick=${onNavigate}>${label}</a>`
    )}
  <//>`;
}

export function Header() {
  const { t, lang, theme, setLang, setTheme } = useApp();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 12);
      const span = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(span > 0 ? Math.min(1, Math.max(0, window.scrollY / span)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return html`<${React.Fragment}>
    <div className="progress" style=${{ transform: `scaleX(${progress})` }}></div>
    <header className="header" data-stuck=${String(stuck)}>
      <div className="wrap header__inner">
        <a className="brand" href="#top" aria-label=${profile.name[lang]}>
          <span className="brand__mark">MA</span>
          <span className="brand__name">${profile.name.en}</span>
        </a>

        <nav className="nav" aria-label="Sections">
          <${NavLinks} />
        </nav>

        <div className="nav__tools">
          <button
            className="icon-btn"
            onClick=${() => setLang(lang === 'en' ? 'ar' : 'en')}
            aria-label=${t.langLabel}
            title=${t.langLabel}
          >
            <${Icon.globe} /><span className="lang-label">${t.langLabel}</span>
          </button>
          <button
            className="icon-btn"
            onClick=${() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label=${t.themeLabel}
            title=${t.themeLabel}
          >
            ${theme === 'dark' ? html`<${Icon.sun} />` : html`<${Icon.moon} />`}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick=${() => setOpen((v) => !v)}
            aria-expanded=${String(open)}
            aria-label=${t.menu}
          >
            ${open ? html`<${Icon.close} />` : html`<${Icon.menu} />`}
          </button>
        </div>
      </div>
    </header>

    <${AnimatePresence}>
      ${open &&
      html`<${motion.nav}
        className="sheet"
        initial=${{ opacity: 0, y: -8 }}
        animate=${{ opacity: 1, y: 0 }}
        exit=${{ opacity: 0, y: -8 }}
        transition=${{ duration: 0.2 }}
        aria-label="Sections"
      >
        <${NavLinks} onNavigate=${() => setOpen(false)} />
      <//>`}
    <//>
  <//>`;
}

/* ---------------- section rail ---------------- */

export function SectionRail() {
  const { t } = useApp();
  const [active, setActive] = useState('about');
  const items = [
    ['about', '01', t.nav.about],
    ['work', '02', t.nav.work],
    ['experience', '03', t.nav.experience],
    ['skills', '04', t.nav.skills],
    ['contact', '05', t.nav.contact],
  ];

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return html`<nav className="rail" aria-label="Sections">
    ${items.map(
      ([id, num, label]) => html`<a key=${id} href=${'#' + id} data-active=${String(active === id)}>
        <span>${num} ${label}</span>
      </a>`
    )}
  </nav>`;
}

/* ---------------- section heading ---------------- */

export function SectionHead({ id, title, lede, eyebrow }) {
  return html`<div className="head">
    <div>
      ${eyebrow && html`<div className="eyebrow" style=${{ marginBottom: '16px' }}>${eyebrow}</div>`}
      <h2 className="head__title" id=${id}>${title}</h2>
    </div>
    ${lede && html`<p className="head__lede">${lede}</p>`}
  </div>`;
}

/* ---------------- marquee ---------------- */

export function Marquee({ items }) {
  const row = (rev) => html`<div className=${'marquee__track' + (rev ? ' marquee__track--rev' : '')}>
    ${items.map((item) => html`<span className="marquee__item" key=${item + (rev ? '-r' : '')}>${item}</span>`)}
    ${items.map((item) => html`<span className="marquee__item" key=${item + (rev ? '-r2' : '-2')}>${item}</span>`)}
  </div>`;
  return html`<div className="marquee" aria-hidden="true">${row(false)}${row(true)}</div>`;
}

/* ---------------- footer ---------------- */

export function Footer() {
  const { t, lang } = useApp();
  return html`<footer className="footer">
    <div className="wrap footer__inner">
      <span>© ${new Date().getFullYear()} ${profile.name[lang]}</span>
      <span>${t.footerNote}</span>
      <a href="#top">${t.backToTop} ↑</a>
    </div>
  </footer>`;
}
