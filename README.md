# Gopinath — Monochrome Full-Page Horizontal Developer Portfolio

A pure **frontend-only** (HTML5, CSS3, Vanilla JavaScript, JSON) **black-and-white full-page horizontal** personal developer portfolio for **Gopinath**.

---

## 1. Folder Structure

```text
profoliomy/
├── index.html
├── README.md
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── profile/
│   │   │   └── gopinath-profile.jpg
│   │   ├── projects/          # Optional real project screenshots
│   │   └── certificates/      # Optional certificate images
│   └── resume/
│       └── Gopinath-Resume.pdf
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── data/
│   └── projects.json
└── js/
    ├── main.js
    ├── navigation.js
    ├── projects.js
    └── animations.js
```

---

## 2. Highlights & Interactions

- **100% Pure Black & White Monochrome**: Strictly `#000000`, `#0A0A0A`, `#121212`, `#FFFFFF`, and neutral grayscale contrast.
- **Full-Page Horizontal Section Scrolling**: Each scroll wheel gesture, swipe, arrow key press, or navigation click transitions smoothly (`translate3d` + cubic-bezier easing) by one full section (`01` → `09`) consistently across every section.
- **9 Distinct Section Animations**:
  1. Hero — Curtain unmask & editorial index drop
  2. About — Editorial horizontal wipe & dossier row cascade
  3. Skills — 3D perspective column flip-in
  4. Projects — Staggered deck skew-settle glide & interactive card glare
  5. Case Studies — Architectural blueprint expand & directional slide modal
  6. Journey — Horizontal rail stroke draw & milestone node pop
  7. Certifications — Elevation lift & seal twist settle
  8. Resume — 3D document unfold
  9. Contact & Footer — Split convergence & footer rise
- **Interactive Image Hover Effects**: Cursor-tracking spotlight glare, magnetic 3D perspective tilt, animated scanline sweep, corner bracket expansion, and hover badge reveal on the Hero portrait, plus cursor glare on project preview stages.
- **100% Pure Frontend**: Zero PHP or backend required.

---

## 3. Running & Deployment

- **Local**: Open `index.html` directly in your browser, or run via XAMPP Apache (`http://localhost/profoliomy/`).
- **Customize Links**: Update `window.PORTFOLIO_CONFIG.socials` in `js/main.js` and project links in `data/projects.json`.
- **GitHub & Vercel**: Push to GitHub and deploy the root folder (`.`) as a static site (`Framework Preset: Other`).
