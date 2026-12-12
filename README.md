# Mohamed Ayman Awara — portfolio

A small site that presents my work: the projects, the stack behind them, and where they live.
It runs at **https://mohamed-a-awara.github.io/**.

## What it is

- **React 18** with `htm` templates instead of JSX, so the browser runs the source directly.
- **Framer Motion** for the entrance animations, the 3D layer stack in the hero, and the tilt on the project cards.
- **Arabic and English**, with the direction switched on `<html>` and the layout written in logical properties, so the whole page flips rather than being mirrored by hand.
- **Dark and light**, picked up from the system on the first visit and remembered after that.

No build step, no bundler, no template. What is in this repository is what the browser runs.

## Files

| File | What lives there |
| --- | --- |
| `index.html` | The shell: meta tags, fonts, and a small inline script that sets the theme and language before the first paint |
| `app.js` | The app state (language, theme) and the page composition |
| `sections.js` | Hero, about, work, experience, skills, contact |
| `components.js` | Header, footer, reveal and tilt primitives, icons |
| `scene.js` | The 3D stack of three plates in the hero |
| `context.js` | The language and theme context |
| `data.js` | Every word on the site, in both languages, and the project list |
| `styles.css` | One stylesheet: tokens, both themes, both directions |
| `avatar.jpg` | The photo in the about card |

## Run it locally

Any static server works, because there is nothing to compile:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

React, ReactDOM, Framer Motion and htm are loaded from `esm.sh`, so the first load needs a network connection.

## Deployment

GitHub Pages serves the repository root on `main`. Pushing to `main` is the deploy.

## Editing the content

Everything a reader sees comes from `data.js`: `ui` holds the interface strings, `projects` the cards, `experience` and `skills` the rest. Both languages sit side by side in each entry, so adding a project means adding one object, not touching the components.
