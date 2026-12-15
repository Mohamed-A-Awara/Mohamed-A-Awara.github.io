import React, { useMemo, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'https://esm.sh/framer-motion@11.11.17?deps=react@18.3.1,react-dom@18.3.1';
import { html, Icon, Reveal, SectionHead, TiltCard } from './components.js';
import { StackScene } from './scene.js';
import { useApp } from './context.js';
import { profile, projects, practice, experience, earlier, education, skills } from './data.js';

const pad = (n) => String(n).padStart(2, '0');

/* ---------------- hero ---------------- */

export function Hero() {
  const { t, lang } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yScene = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const line = {
    hidden: { opacity: 0, y: 22 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.09 * i, ease: [0.22, 0.61, 0.36, 1] } }),
  };

  return html`<section className="hero" id="top" ref=${ref}>
    <div className="hero__bg"></div>
    <div className="hero__glow"></div>
    <div className="wrap hero__grid">
      <${motion.div} style=${reduce ? {} : { y: yText, opacity: fade }}>
        <${motion.div} custom=${0} variants=${line} initial=${reduce ? false : 'hidden'} animate="show">
          <div className="eyebrow">${profile.role[lang]} · ${profile.stackLine[lang]}</div>
        <//>

        <${motion.h1} className="hero__title" custom=${1} variants=${line} initial=${reduce ? false : 'hidden'} animate="show">
          ${profile.name[lang]}
          <span>${profile.location[lang]} · ${profile.languages[lang]}</span>
        <//>

        <${motion.p} className="hero__lead" custom=${2} variants=${line} initial=${reduce ? false : 'hidden'} animate="show">
          ${t.heroLead}
        <//>

        <${motion.div} className="hero__actions" custom=${3} variants=${line} initial=${reduce ? false : 'hidden'} animate="show">
          <a className="btn btn--primary" href="#work">
            ${t.ctaWork}<${Icon.arrow} className="rtl-flip" />
          </a>
          <a className="btn btn--ghost" href=${profile.github} target="_blank" rel="noreferrer">
            <${Icon.github} />${t.ctaGithub}
          </a>
        <//>

        <${motion.div} className="hero__facts" custom=${4} variants=${line} initial=${reduce ? false : 'hidden'} animate="show">
          ${t.facts.map(
            (fact, i) =>
              html`<span key=${fact} className=${'chip' + (i === 0 ? ' chip--accent' : '')}>
                ${i === 0 && html`<span className="dot"></span>`}${fact}
              </span>`
          )}
        <//>
      <//>

      <${motion.div} style=${reduce ? {} : { y: yScene }}>
        <${StackScene} />
      <//>
    </div>
    <div className="hero__cue">${t.scrollCue}</div>
  </section>`;
}

/* ---------------- about ---------------- */

export function About() {
  const { t, lang } = useApp();
  const rows = [
    [t.factRole, t.factRoleValue],
    [t.factWhere, profile.location[lang]],
    [t.factLangs, profile.languages[lang]],
    [t.factStack, t.factStackValue],
  ];

  return html`<section className="section" id="about">
    <div className="wrap">
      <${SectionHead} id="about-title" eyebrow="01" title=${t.aboutTitle} lede=${t.aboutLede} />
      <div className="about">
        <${Reveal} className="about__text">
          <p>${t.aboutP1}</p>
          <p>${t.aboutP2}</p>
        <//>
        <${Reveal} delay=${0.08}>
          <div className="about__card">
            <div className="about__head">
              <img className="avatar" src=${profile.avatar} alt=${profile.name[lang]} width="60" height="60" loading="lazy" />
              <div>
                <div className="about__name">${profile.name[lang]}</div>
                <div className="about__role">${profile.role[lang]}</div>
              </div>
            </div>
            <dl className="facts">
              ${rows.map(([k, v]) => html`<div key=${k}><dt>${k}</dt><dd>${v}</dd></div>`)}
            </dl>
          </div>
        <//>
      </div>
    </div>
  </section>`;
}

/* ---------------- work ---------------- */

function ProjectCard({ project, index }) {
  const { t, lang } = useApp();
  const labelFor = (label) => (label === 'demo' ? t.linkDemo : label === 'api' ? t.linkApi : t.linkCode);

  return html`<${motion.div}
    layout
    initial=${{ opacity: 0, y: 20 }}
    animate=${{ opacity: 1, y: 0 }}
    exit=${{ opacity: 0, y: -10 }}
    transition=${{ duration: 0.4, delay: index * 0.035, ease: [0.22, 0.61, 0.36, 1] }}
  >
    <${TiltCard}>
      <div className="card__top">
        <span className="card__kind">${t.kinds[project.kind]}</span>
        <span className="card__index">${pad(index + 1)} · ${project.year}</span>
      </div>

      <h3 className="card__title">${project.name[lang]}</h3>
      <p className="card__tagline">${project.tagline[lang]}</p>
      <p className="card__desc">${project.desc[lang]}</p>

      <div className="card__highlights">
        ${project.highlights[lang].map((h) => html`<span className="highlight" key=${h}>${h}</span>`)}
      </div>

      <ul className="card__features">
        ${project.features[lang].map((f) => html`<li key=${f}>${f}</li>`)}
      </ul>

      ${project.stack.length > 0 &&
      html`<div className="card__stack">
        ${project.stack.map((s) => html`<span className="tag" key=${s}>${s}</span>`)}
      </div>`}

      <div className="card__links">
        ${project.private && html`<span className="tag">${project.note ? project.note[lang] : t.privateNote}</span>`}
        ${project.links.map(
          (link) => html`<a
            key=${link.url}
            className=${'link-btn' + (link.label === 'demo' ? ' link-btn--primary' : '')}
            href=${link.url}
            target="_blank"
            rel="noreferrer"
          >
            ${link.label === 'demo' ? html`<${Icon.upRight} />` : html`<${Icon.github} />`}
            ${labelFor(link.label)}
          </a>`
        )}
      </div>
    <//>
  <//>`;
}

function Tile({ item, index }) {
  const { lang } = useApp();
  const href = item.demo || item.repo;
  return html`<${motion.a}
    className="tile"
    href=${href}
    target="_blank"
    rel="noreferrer"
    initial=${{ opacity: 0, y: 12 }}
    whileInView=${{ opacity: 1, y: 0 }}
    viewport=${{ once: true, margin: '-40px' }}
    transition=${{ duration: 0.4, delay: Math.min(index * 0.02, 0.3) }}
  >
    <span className="tile__top">
      <span>${pad(index + 1)}</span>
      <span>${item.year}</span>
    </span>
    <span className="tile__name">${item.name}</span>
    <span className="tile__note">${item.note[lang]}</span>
    <span className="tile__stack">
      ${item.stack.map((s) => html`<span key=${s}>${s}</span>`)}
    </span>
    <span className="tile__go">${item.demo ? html`<${Icon.upRight} />` : html`<${Icon.github} />`}</span>
  <//>`;
}

export function Work() {
  const { t } = useApp();
  const [filter, setFilter] = useState('all');

  const counts = useMemo(() => {
    const base = { all: projects.length, fullstack: 0, frontend: 0, backend: 0, practice: practice.length };
    projects.forEach((p) => (base[p.kind] += 1));
    return base;
  }, []);

  const showGrid = filter === 'all' || filter === 'fullstack' || filter === 'frontend' || filter === 'backend';
  const showPractice = filter === 'all' || filter === 'practice';
  const shown = filter === 'all' ? projects : projects.filter((p) => p.kind === filter);
  const order = ['all', 'fullstack', 'frontend', 'backend', 'practice'];

  return html`<section className="section" id="work">
    <div className="wrap">
      <${SectionHead} id="work-title" eyebrow="02" title=${t.workTitle} lede=${t.workLede} />

      <div className="filters" role="tablist" aria-label=${t.workTitle}>
        ${order.map(
          (key) => html`<button
            key=${key}
            className="filter"
            role="tab"
            aria-selected=${String(filter === key)}
            data-active=${String(filter === key)}
            onClick=${() => setFilter(key)}
          >
            <span>${t.filters[key]}<span className="filter__count">${counts[key]}</span></span>
          </button>`
        )}
      </div>

      ${showGrid &&
      html`<${motion.div} layout className="grid">
        <${AnimatePresence} mode="popLayout">
          ${shown.map((project, i) => html`<${ProjectCard} key=${project.id} project=${project} index=${i} />`)}
        <//>
      <//>`}

      ${showPractice &&
      html`<div className="practice">
        <div className="practice__head">
          <div>
            <h3 className="practice__title">${t.practiceTitle}</h3>
            <p className="practice__lede">${t.practiceLede}</p>
          </div>
          <span className="practice__count">${practice.length} ${t.practiceCount}</span>
        </div>
        <div className="tiles">
          ${practice.map((item, i) => html`<${Tile} key=${item.id} item=${item} index=${i} />`)}
        </div>
      </div>`}
    </div>
  </section>`;
}

/* ---------------- experience ---------------- */

export function Experience() {
  const { t, lang } = useApp();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 65%'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return html`<section className="section" id="experience">
    <div className="wrap">
      <${SectionHead} id="experience-title" eyebrow="03" title=${t.experienceTitle} lede=${t.experienceLede} />

      <div className="timeline" ref=${ref}>
        ${!reduce && html`<${motion.div} className="timeline__line" style=${{ scaleY: lineScale }} />`}
        ${experience.map(
          (job, i) => html`<${Reveal} key=${job.org.en} delay=${i * 0.06} className="job">
            <div className="job__when">${job.when[lang]}</div>
            <div>
              <div className="job__role">${job.role[lang]}</div>
              <div className="job__org">${job.org[lang]}</div>
              <p className="job__desc">${job.desc[lang]}</p>
            </div>
          <//>`
        )}
      </div>

      <div className="earlier">
        ${earlier.map((e) => html`<span key=${e.name}><strong>${e.name}</strong>${e.role ? ' · ' + e.role[lang] : ''} · ${e.when}</span>`)}
        <span>
          <strong>${t.educationTitle}:</strong> ${education.school[lang]} · ${education.when[lang]}
        </span>
      </div>
    </div>
  </section>`;
}

/* ---------------- skills ---------------- */

export function Skills() {
  const { t, lang } = useApp();

  return html`<section className="section" id="skills">
    <div className="wrap">
      <${SectionHead} id="skills-title" eyebrow="04" title=${t.skillsTitle} lede=${t.skillsLede} />
      <div className="skills">
        ${skills.map(
          (group, i) => html`<${Reveal} key=${group.label.en} delay=${i * 0.05} className="skill-group">
            <h3>${group.label[lang]}</h3>
            <ul>
              ${group.items.map((item) => html`<li key=${item}>${item}</li>`)}
            </ul>
          <//>`
        )}
      </div>
    </div>
  </section>`;
}

/* ---------------- contact ---------------- */

export function Contact() {
  const { t } = useApp();

  return html`<section className="section contact" id="contact">
    <div className="wrap contact__inner">
      <div>
        <h2 className="contact__title">${t.contactTitle}</h2>
        <p className="head__lede" style=${{ marginTop: '16px' }}>${t.contactLede}</p>
        <a className="mail" href=${'mailto:' + profile.email}>${profile.email}</a>
      </div>

      <div className="contact__links">
        <a className="contact__link" href=${profile.github} target="_blank" rel="noreferrer">
          <span>${t.contactLinks.github}</span><${Icon.upRight} />
        </a>
        <a className="contact__link" href=${profile.linkedin} target="_blank" rel="noreferrer">
          <span>${t.contactLinks.linkedin}</span><${Icon.upRight} />
        </a>
        <a className="contact__link" href=${'mailto:' + profile.email}>
          <span>${t.contactLinks.email}</span><${Icon.mail} />
        </a>
      </div>
    </div>
  </section>`;
}