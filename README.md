# RAW_TYPE_COLLECTIVE

![License](https://img.shields.io/badge/License-MIT-black.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)
![GSAP](https://img.shields.io/badge/GSAP-Animation-00AEEF.svg)

> **EXPERIMENTAL.TYPOGRAPHY**
> **NO.BS.JUST.GRID.**

**RAW_TYPE_COLLECTIVE** is a Brutalist, anti-design web portfolio built to reject corporate softness and embrace architectural, skeletal internet structures. Built for an experimental design agency / gallery focusing on high-impact visual delivery over generic templates.

---

## 01. INTENT & SYSTEM

Form follows function, but function is dictated by the precise constraints of the grid. 

This project explores **Digital Brutalism**.
No gradients. No soft shadows. No rounded corners. Only the raw unadulterated interaction of monochrome pixels and stark high-contrast boundaries. 

The aesthetic relies on strict 1px and 3px structural borders, revealing the framework of the UI rather than hiding it. 

---

## 02. PREVIEWS

| HERO / HOME | PAMERAN (ARCHIVE) |
|---|---|
| ![Home](./public/screenshots/home.png) | ![Pameran](./public/screenshots/pameran.png) |

| TENTANG (MANIFESTO) | KONTAK (INITIATE) |
|---|---|
| ![Tentang](./public/screenshots/tentang.png) | ![Kontak](./public/screenshots/kontak.png) |

---

## 03. CORE TECHNOLOGIES

- **Next.js 15 (App Router)** - Server-first architecture and routing.
- **Tailwind CSS v4** - Precision grid layouts and utility constraints.
- **GSAP & ScrollTrigger** - Cinematic scroll parallax, pinning, and layout flips.
- **Split-Type** - Deep typography cascading and scramble effects.
- **React 19** - Utilizing modern concurrent features.

---

## 04. KEY UX FEATURES

- **Cinematic Scroll Parallax:** Massive background typography moves at 30% speed of the foreground (`yPercent: 30`), creating extreme depth without 3D models.
- **Text Scramble Reveal:** Custom decoder string animations triggering sequentially as components enter the viewport.
- **GSAP Flip Masonry Layout:** The `SELECTED.WORKS` gallery asymmetrically distributes images, fluidly rearranging themselves into positions when sorting categories.
- **"Visible Structure" Theme:** Absolute boundaries using standard CSS Custom Properties (`var(--ink)`, `var(--paper)`, `var(--cyan)`).

---

## 05. INSTALLATION SEQUENCE

Initialize the structure locally.

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/rawtype.git

# 2. Enter directory
cd rawtype

# 3. Install dependencies
npm install

# 4. Initiate local environment
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the architecture.

---

## 06. FRAMEWORK & TYPOGRAPHY
The project utilizes two primary typefaces enforcing structural rigidity:
- `Space Mono` (Google Fonts) - Main structural body and interaction type.
- `IBM Plex Mono` (Google Fonts) - Secondary constraints.

## 07. LICENSE
This project is open-sourced under the MIT License. Execute, fork, and disassemble freely.
