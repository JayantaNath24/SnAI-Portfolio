# Jayanta Nath — Personal Engineering Portfolio

> **End-of-First-Semester B.Tech CSE (AI & ML) Portfolio**  
> **Institution:** Newton School of Technology (NST), Pune  
> **Domain Focus:** Automotive Software, Machine Mechanics, Telemetry & Algorithmic Foundations  
> **GitHub Repository:** [github.com/JayantaNath24/SnAI-Portfolio](https://github.com/JayantaNath24/SnAI-Portfolio)  
> **Live Website:** [jayantanath24.github.io/SnAI-Portfolio](https://jayantanath24.github.io/SnAI-Portfolio/)  
> **Contact:** [jollynath.shillong@gmail.com](mailto:jollynath.shillong@gmail.com) &bull; [LinkedIn](https://www.linkedin.com/in/jayanta-nath-5b521042b/) &bull; [Instagram @jayanta_creates](https://www.instagram.com/jayanta_creates/)

---

## 🏎️ Engineering Aesthetics & Design Philosophy

This portfolio is engineered with a **modern performance aesthetic** inspired by contemporary automotive technology, telemetry dashboards, and motorsport precision:
- **Base Palette:** Deep graphite surfaces (`#0b0d11`, `#12151c`) with high-contrast text rendering and telemetry grid lines.
- **Accents:** Restrained racing red (`#e10600`) and telemetry amber/green status indicators.
- **Typography:** Technical monospaced typography (`JetBrains Mono`, `Chakra Petch`) paired with high-legibility clean interface text (`Inter`).
- **Focus:** 100% centered on genuine engineering work, academic integrity, and confirmed competencies—avoiding dealership cliches or distracting arcade animations.

---

## 📂 Project Architecture

The portfolio is structured as a lightweight, lightning-fast, zero-dependency static web application:

```
Portfolio 1/
├── index.html        # Semantic HTML5 markup, ARIA accessibility landmarks, structured sections
├── styles.css        # Responsive CSS3 layout, CSS custom properties, telemetry components
├── script.js         # Scrollspy, mobile drawer navigation, clipboard utilities, checklist state
└── README.md         # Architecture, deployment guide, and pre-submission audit checklist
```

---

## 🚀 How to Run the Website Locally

You do **not** need Node.js, npm, or heavy build tools to view or run this website.

### Option 1: Direct File Opening (Simplest)
Simply double-click `index.html` or open it directly in Chrome, Safari, Firefox, or Edge.

### Option 2: Python HTTP Server (Recommended)
From your macOS Terminal inside this directory (`/Users/jayanta/Portfolio 1`), run:

```bash
python3 -m http.server 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

To stop the server at any time, press `Ctrl + C` in the Terminal.

---

## 🌐 How to Deploy Publicly for Free (GitHub Pages)

To make your portfolio publicly accessible for professors, peers, and recruiters:

### Step 1: Initialize Git and Commit
```bash
git init
git add .
git commit -m "feat: initial commit of Jayanta Nath engineering portfolio"
```

### Step 2: Push to GitHub
Create a new public repository on GitHub under your account `JayantaNath24`:
- Name the repo `JayantaNath24.github.io` (for a root personal domain) or `portfolio`.

Link and push:
```bash
git branch -M main
git remote add origin https://github.com/JayantaNath24/JayantaNath24.github.io.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub: `https://github.com/JayantaNath24/JayantaNath24.github.io`.
2. Click **Settings** > **Pages** (in the left sidebar).
3. Under **Build and deployment** > **Branch**, select `main` and `/ (root)`, then click **Save**.
4. In 1–2 minutes, your website will be live at:
   `https://jayantanath24.github.io`

---

## 📋 Pre-Submission Verification Checklist

Before final academic grading and portfolio submission, please verify and fill in the following items in `index.html` (or click the **Audit Checklist** button on the top-right of the portfolio website):

| # | Section | Item to Complete | Location in `index.html` |
|---|---|---|---|
| 1 | **Section 03 (S&AI)** | Insert your verified **S&AI Task ID #1** (e.g. `SAI-T01`) and direct pull request link. | Line ~250 |
| 2 | **Section 03 (S&AI)** | Insert your verified **S&AI Task ID #2** (e.g. `SAI-T02`) and direct pull request link. | Line ~280 |
| 3 | **Section 04 (Projects)** | Add the GitHub repository link & live demo URL for **Tokenizer & Groq AI Playground**. | Line ~330 |
| 4 | **Section 04 (Projects)** | Add the repository or preview link for the **Porsche 911 Engineering Library**. | Line ~375 |
| 5 | **Section 04 (Projects)** | Add the repository URL for your **Algorithmic Python Program Suite**. | Line ~415 |
| 6 | **Section 05 (Education)** | Add your official expected graduation year (e.g. `2028` or `2029`). | Line ~460 |
| 7 | **Section 05 (Achievements)** | Add the **Year** and certificate/proof link for the **First Prize in District-Level Art Competition**. | Line ~485 |

---

## 🛠️ Verification & Compliance

- **No Invented Experience:** All listed technical skills, projects, and achievements are restricted strictly to confirmed coursework and factual credentials.
- **Academic Integrity:** Missing repository URLs and task IDs are explicitly flagged with `[ACTION REQUIRED]` badges rather than fabricated.
- **Accessibility:** Includes keyboard navigation, high contrast text ratios, ARIA attributes, semantic landmarks, and skip-to-content links.
