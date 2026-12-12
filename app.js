import React, { useEffect, useMemo, useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
import { AppCtx } from './context.js';
import { html, Header, Footer, Marquee, SectionRail } from './components.js';
import { Hero, About, Work, Experience, Skills, Contact } from './sections.js';
import { ui, marquee, profile } from './data.js';

const THEME_COLOR = { dark: '#08090b', light: '#f7f6f2' };

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [lang, setLang] = useState(() => (document.documentElement.lang === 'ar' ? 'ar' : 'en'));

  // Theme and language are written onto <html> so CSS and direction follow.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ma-theme', theme);
    } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR[theme] || THEME_COLOR.dark);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar' ? `${profile.name.ar} — ${profile.role.ar}` : `${profile.name.en} — ${profile.role.en}`;
    try {
      localStorage.setItem('ma-lang', lang);
    } catch (e) {}
  }, [lang]);

  const value = useMemo(
    () => ({ lang, theme, setLang, setTheme, t: ui[lang] }),
    [lang, theme]
  );

  return html`<${AppCtx.Provider} value=${value}>
    <${Header} />
    <${SectionRail} />
    <main>
      <${Hero} />
      <${Marquee} items=${marquee} />
      <${About} />
      <${Work} />
      <${Experience} />
      <${Skills} />
      <${Contact} />
    </main>
    <${Footer} />
  <//>`;
}

createRoot(document.getElementById('root')).render(html`<${App} />`);
