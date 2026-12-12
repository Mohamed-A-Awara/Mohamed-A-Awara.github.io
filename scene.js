import React, { useEffect } from 'https://esm.sh/react@18.3.1';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'https://esm.sh/framer-motion@11.11.17?deps=react@18.3.1,react-dom@18.3.1';
import { html } from './components.js';
import { useApp } from './context.js';

// Three plates stacked in depth: interface, API, data.
// The assembly tilts with the pointer, drifts on its own, and sits over a grid floor.

const layers = [
  { key: 'ui', label: { en: 'Layer 01 · interface', ar: 'الطبقة ٠١ · الواجهة' }, title: 'React · TypeScript', x: -64, y: -100, z: 56, bars: [46, 30, 38] },
  { key: 'api', label: { en: 'Layer 02 · API', ar: 'الطبقة ٠٢ · الـAPI' }, title: 'Node · Express', x: 0, y: 0, z: 0, bars: [34, 46, 24] },
  { key: 'data', label: { en: 'Layer 03 · data', ar: 'الطبقة ٠٣ · البيانات' }, title: 'MongoDB', x: 64, y: 100, z: -56, bars: [26, 38, 32] },
];

export function StackScene() {
  const { lang } = useApp();
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(py, { stiffness: 60, damping: 18 });
  const tiltY = useSpring(px, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      px.set(x * 18);
      py.set(-y * 14);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, px, py]);

  return html`<div className="scene" aria-hidden="true">
    <div className="scene__beam"></div>
    <div className="scene__floor"></div>
    <div className="scene__orbit"></div>
    <div className="scene__orbit scene__orbit--2"></div>

    <${motion.div}
      className="scene__inner"
      style=${{
        rotateX: reduce ? 46 : tiltX,
        rotateY: reduce ? -10 : tiltY,
        transformStyle: 'preserve-3d',
      }}
      animate=${reduce ? {} : { rotateZ: [-22, -16, -22] }}
      transition=${reduce ? {} : { duration: 18, repeat: Infinity, ease: 'easeInOut' }}
    >
      ${layers.map(
        (layer, i) => html`<${motion.div}
          key=${layer.key}
          className="plate-slot"
          style=${{ x: layer.x, y: layer.y, z: layer.z, transformStyle: 'preserve-3d' }}
          initial=${{ opacity: 0, z: layer.z - 70 }}
          animate=${reduce
            ? { opacity: 1, z: layer.z }
            : { opacity: 1, z: [layer.z, layer.z + 16, layer.z] }}
          transition=${reduce
            ? { duration: 0.4 }
            : {
                opacity: { duration: 0.8, delay: 0.2 + i * 0.12 },
                z: { duration: 7 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 },
              }}
        >
          <div className="plate">
            <div className="plate__text">
              <div className="plate__label">${layer.label[lang]}</div>
              <div className="plate__title">${layer.title}</div>
            </div>
            <div className="plate__bars">
              ${layer.bars.map(
                (w, k) =>
                  html`<div
                    key=${k}
                    className=${'plate__bar' + (k === 1 ? ' plate__bar--accent' : '')}
                    style=${{ width: w + 'px' }}
                  ></div>`
              )}
            </div>
          </div>
        <//>`
      )}
    <//>
  </div>`;
}
