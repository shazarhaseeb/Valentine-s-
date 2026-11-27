# MechHQ • Hadiya ⚙️

> **4-Year AKTU B.Tech Mechanical Engineering Study App & Personal Academic Headquarters**

MechHQ is an installable, offline-first Progressive Web App (PWA) built specifically for **Hadiya** (currently in Semester 1) to navigate her 4-year Mechanical Engineering degree under Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow.

---

## 🌟 Key Features

### 1. 🏠 Roadmap (4-Year Level-Up Hub)
- **1st-Year Group Switcher:** 1-tap dynamic toggle between **Physics Group** (*Engg Physics, Maths-I, Basic Electrical, PPS, FME*) and **Chemistry Group** (*Engg Chemistry, Maths-I, Basic Electronics, FME, Soft Skills*).
- **8-Semester Syllabus Tracker:** Full 5-unit syllabus checklists per subject, linked directly with AKTU notes and PYQs.
- **Dynamic Resource Vault:** Inline `"+ Apna PDF / Drive Link Add Karo"` button on every subject to store personal notes, teacher handouts, or Google Drive folders.
- **"Mera Result Aa Gaya! 🎓" Semester Progression Engine:** Log semester SGPA (`0.00 – 10.00`), optional thoughts, and optional marksheet image. Storage-safe canvas downscaler automatically compresses uploads to `<25KB`. Unlocking triggers gold confetti and updates the 4-year progress bar!
- **Graduation Felicitation Letter:** Unlocks upon completing Semester 8 as a graduation keepsake.

### 2. 📊 Tracker (75% Attendance Guardian + SGPA/CGPA Hub)
- **AKTU 75% Attendance Guardian:** Color-coded status (Safe $\ge 75\%$, Warning $70-74\%$, Danger $<70\%$) with live recommendations:
  - *Above 75%:* Tells exact number of safe bunk classes available.
  - *Below 75%:* Tells exact consecutive classes required to reach 75%.
  - 1-tap `+ Present`, `+ Absent`, Undo (`↺`), and custom subject creation.
- **AKTU SGPA & CGPA Hub:** Credit-weighted AKTU 10-point scale grade calculator and 8-semester CGPA progression bar chart.

### 3. ⚙️ Toolkit (Mechanical Engineering Core)
- **6-Category Live Unit Converter:** Instant live conversions with swap (`⇄`) for Pressure, Energy, Power, Force & Torque, Angle & Speed, and Temperature (°C, K, °F).
- **Searchable Formula Quick-Sheet:** 40+ curated formulas with filter chips (*Maths & Physics, FME / Mechanics, Thermodynamics, Fluid & SOM*) with SI units and variable definitions.
- **Notes & PYQ Vault:** Subject-tagged repository for reference links and study materials.

### 4. ⏱️ Focus Hub (Study Engine & Wellness)
- **Pomodoro Study Timer:** 25m Focus / 5m Short Break / 15m Long Break intervals with circular SVG countdown ring, daily completed sessions counter, and zero-dependency Web Audio chime.
- **Work Checklist:** Track upcoming assignments, lab record submissions, and tutorials.
- **Gentle Mood Booster:** Classy, grounded, non-repeating Hinglish words of encouragement for study exhaustion.

---

## 🎨 Visual Design Philosophy
- **College-Safe & Classy:** Deep Obsidian Slate (`#0F141C`) background, frosted glass cards (`rgba(22, 30, 42, 0.88)`), Champagne Gold (`#F3CFA0`), and Surgical Teal (`#2DD4BF`).
- **High-Contrast Dark Inputs:** `#111827` dark inputs with crisp `#F8FAFC` text and gold focus rings — never washed out or illegible in bright daylight.
- **Mobile-First & Desktop Optimized:** Supports iOS safe-area insets (`env(safe-area-inset-bottom)`), `100dvh` viewport height, and responsive grid layouts from `390px` to `1280px`.

---

## 🚀 Architecture & Zero-Build Deployment
- Pure vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**.
- No Node/npm, no Webpack, no Vite — deploys instantly to **Vercel**, **GitHub Pages**, or **Netlify** with zero configuration.
- **PWA Capabilities:** Standalone app manifest (`manifest.json`), custom SVG app icon (`icon.svg`), and cache-first offline service worker (`sw.js`).
