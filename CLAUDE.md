# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the site

```bash
python3 serve.py          # Python server on http://localhost:3456
# or
ruby serve.rb             # Ruby/WEBrick alternative, same port
```

Open `http://localhost:3456` in a browser — no build step required.

## Architecture

This is a **no-build, single-file React portfolio** for Rahul Patwardhan (Lead Data Analyst). React 18 and Babel standalone are loaded from unpkg CDN; JSX is transpiled in the browser at runtime.

### Two HTML entry points

- **`index.html`** — canonical production file. All CSS, React components, SVG assets, and content live in this one file. This is what gets served and what visitors see.
- **`index-neural.html`** — an alternative visual design variant (uses Barlow Condensed display font). Not the primary file.

### `hifi/` directory

Separate JSX component files (App.jsx, Hero.jsx, Experience.jsx, Tools.jsx, etc.) plus CSS files (styles.css, extras.css, colors_and_type.css). These are the **component source files** used during design and iteration. They are not bundled — each file exposes its component via `window.ComponentName = ComponentName`. Changes to `hifi/` files must be manually reflected in `index.html` to take effect on the live site.

### Component map (all in `index.html`)

| Component | Purpose |
|---|---|
| `Cursor` | Custom animated cursor (ring + dot), disabled on touch devices |
| `Nav` | Top nav with active-section tracking via scroll listener |
| `Hero` | Landing with inline SVG art and CTA buttons |
| `About` | Bio section |
| `Experience` | Toggle between `ExperienceTimeline` (list) and `ExperienceChart` (SVG career chart) |
| `Tools` | 4-card grid of tools built |
| `Contact` | Form (UI only, no backend) + contact details sidebar |
| `Footer` | Copyright row |

### Design system

CSS custom properties are defined in `:root` in `index.html`. Key tokens:

- **Colors**: `--purple-200` through `--purple-600`, `--fg-1` through `--fg-4`, `--bg`, `--bg-elev-1/2`
- **Themes**: dark (default) / light — toggled via `data-theme` on `<html>`, persisted to `localStorage` under key `rp-theme`
- **Fonts**: Geist (sans), Geist Mono — loaded from Google Fonts
- **Easing**: `--ease-out: cubic-bezier(0.22,1,0.36,1)`

The `Icon` component renders Lucide-style SVG icons from a hardcoded `ICONS` map. Add new icons there.

### Content data

Career history lives in the `EXP` array and the `CPT` (chart points) array, both at the top of the Experience section in `index.html`. Resume is served as a static file: `RahulPatwardhan_Resume.pdf`.
