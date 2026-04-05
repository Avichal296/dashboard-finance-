# FinFlow — Premium Finance Dashboard

> A production-grade, interactive Finance Dashboard built as a MERN stack UI assignment.
> Dark-theme, role-based access, 3D visuals, animated transitions, and real-time financial insights.

---

## Project Overview

**FinFlow** is a premium Finance Dashboard UI demonstrating advanced React patterns, Aceternity UI integration, Framer Motion animations, and role-based access control. The dashboard presents 23 realistic financial transactions across 14 categories with live-computed insights, interactive Recharts visualisations, and a Spline 3D background in the balance card.

The UI is built around a **dark luxury aesthetic** — inspired by Bloomberg Terminal meets Linear.app — with an animated Aurora background, glassmorphic cards, and a TracingBeam-guided transaction ledger.

---

## Tech Stack

| Layer             | Technology                                                                 |
|-------------------|----------------------------------------------------------------------------|
| Framework         | React 18 + Vite                                                            |
| Styling           | Tailwind CSS v3                                                            |
| UI Components     | Aceternity UI (GlowingEffect, TracingBeam, SparklesCore, AuroraBackground, TextGenerateEffect) |
| Animation         | Framer Motion v11                                                          |
| 3D Visuals        | Spline (`@splinetool/react-spline`)                                        |
| Charts            | Recharts v2                                                                |
| State Management  | React Context API                                                          |
| Icons             | Inline SVG (zero external icon deps)                                       |
| Fonts             | Syne (headings) + DM Sans (body) via Google Fonts                         |

---

## Features

### Core Dashboard
- **Bento Grid Layout** — 4-card asymmetric grid with Balance Trend AreaChart, Total Balance card, Income vs Expenses BarChart, and Category Spending PieChart
- **Aurora Background** — multi-layer animated radial gradient blobs with grain overlay and dot-grid texture
- **Stats Strip** — real-time summary of transaction count, pending items, total income and expense

### Role-Based Access (Admin / Viewer)
- **Admin Mode** — full CRUD: Add, Edit, Delete transactions; amber shield indicator
- **Viewer Mode** — read-only; Add button hidden; Edit/Delete actions hidden; blue viewer banner shown
- Role toggle in sidebar with spring-physics animated knob; persists across the session via Context

### Transactions Table
- **TracingBeam** — animated glowing beam traces scroll progress down the ledger
- **Live Search** — filters by title, description, and category as you type
- **Category Dropdown** — filter by any of 14 categories
- **Type Toggle** — All / Income / Expense pill switcher
- **Multi-column Sort** — click any column header (Transaction, Date, Amount) with asc/desc toggle
- **Animated Rows** — Framer Motion AnimatePresence with staggered entry and exit animations
- **Edit Modal** — spring-animated modal for editing transaction fields (Admin only)
- **Delete** — with confirmation dialog (Admin only)
- **Add Modal** — full form modal triggered from the header Add button (Admin only)

### Aceternity UI Components
- **GlowingEffect** — radial gradient follows cursor position on every card hover
- **SparklesBackground** — randomised animated particles on the Total Balance card
- **AuroraBackground** — animated aurora blobs with grain and grid texture
- **TextGenerateEffect** — word-by-word blur-animate reveal on scroll into view
- **TracingBeam** — scroll-progress beam with glowing dot

### AI Insights Section
- 4 insights computed dynamically from live mockData: savings rate analysis, top spending category warning, investment ratio tip, pending transaction alert
- Scroll-triggered TextGenerateEffect — insights only animate once the section scrolls into view

### Spline 3D
- Lazy-loaded via React.lazy + Suspense — zero impact on Time-To-Interactive
- Positioned as an ambient background inside the Total Balance card

### Responsive Design
- **Mobile** — Bento Grid stacks to single column; sidebar becomes hamburger drawer with spring slide-in
- **Tablet** — 2-column Bento Grid; sidebar visible
- **Desktop** — Full 4-card Bento Grid; collapsible sidebar (68px icon rail to 236px full width)

---

## Project Structure

```
finflow/
├── public/
├── src/
│   ├── context/
│   │   └── FinanceContext.jsx      # Role + Transactions + Filter state
│   ├── data/
│   │   └── mockData.js             # 23 transactions, helpers, chart data
│   ├── components/
│   │   ├── BentoGrid.jsx           # 4 chart/stat cards with Aceternity effects
│   │   ├── TransactionsTable.jsx   # TracingBeam table with CRUD modals
│   │   └── InsightsSection.jsx     # TextGenerateEffect + dynamic insights
│   ├── App.jsx                     # Root: Provider + Layout + Lazy Suspense
│   ├── main.jsx                    # ReactDOM.createRoot entry point
│   └── index.css                   # Tailwind directives + font imports
├── index.html
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## How to Run

### Prerequisites
- Node.js >= 18
- npm >= 9

### 1. Clone and install

```bash
git clone https://github.com/your-username/finflow-dashboard.git
cd finflow-dashboard
npm install
```

### 2. Install required dependencies

```bash
# Core UI + animation + charts
npm install framer-motion recharts

# Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Spline 3D (optional)
npm install @splinetool/react-spline @splinetool/runtime
```

### 3. Configure Tailwind

`tailwind.config.js`:
```js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

`src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

* { font-family: 'DM Sans', sans-serif; }
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for production

```bash
npm run build
npm run preview
```

---

## Component Architecture

```
App.jsx
└── FinanceProvider  (Context: role, transactions, filters, summary, chart data)
    └── DashboardInner
        ├── AuroraBackground
        ├── Sidebar           (lg: collapsible, role toggle with spring knob)
        ├── MobileDrawer      (AnimatePresence slide-in, hamburger trigger)
        └── Main
            ├── TopHeader     (sticky, live balance pill, add button)
            ├── ViewerBanner  (AnimatePresence banner for Viewer mode)
            ├── StatsStrip    (4 live-computed stat cards)
            ├── Suspense → BentoGrid
            │   ├── BalanceTrendCard    (AreaChart + GlowingBorder + LiftCard)
            │   ├── TotalBalanceCard    (Sparkles + Spline 3D + savings bar)
            │   ├── IncomeExpenseCard   (BarChart)
            │   └── CategoryPieCard    (PieChart + interactive legend)
            ├── Suspense → TransactionsTable
            │   ├── TracingBeam
            │   ├── Search + Category + Type controls
            │   ├── AnimatePresence rows (staggered)
            │   ├── EditModal  (Admin)
            │   └── AddModal   (Admin)
            └── Suspense → InsightsSection
                └── InsightCard x4  (TextGenerateEffect, scroll-triggered)
```

---

## Role-Based Access System

Enforced at two levels:

**Data layer** (`FinanceContext.jsx`) — mutations are no-ops for Viewer:
```js
const addTransaction    = (txn)        => { if (!isAdmin) return; ... }
const editTransaction   = (id, fields) => { if (!isAdmin) return; ... }
const deleteTransaction = (id)         => { if (!isAdmin) return; ... }
```

**UI layer** — elements conditionally rendered via AnimatePresence:

| Element              | Admin                        | Viewer                         |
|----------------------|------------------------------|--------------------------------|
| Add button           | Visible, functional          | Hidden (AnimatePresence exit)  |
| Edit / Delete        | Visible on row hover         | Column hidden                  |
| Role chip            | Amber shield icon            | Sky blue eye icon              |
| Viewer banner        | Not rendered                 | Slides in with motion          |
| Toggle knob          | Right / on position          | Left / off position            |

---

## Spline 3D Integration

Install the package:
```bash
npm install @splinetool/react-spline @splinetool/runtime
```

Add inside `TotalBalanceCard` in `BentoGrid.jsx`:
```jsx
import { Suspense, lazy } from "react";
const Spline = lazy(() => import("@splinetool/react-spline"));

// Before the z-10 content div inside the card:
<div className="absolute inset-0 overflow-hidden rounded-2xl opacity-35 pointer-events-none">
  <Suspense fallback={null}>
    <Spline scene="https://prod.spline.design/YOUR_SCENE_URL/scene.splinecode" />
  </Suspense>
</div>
```

Recommended free community scenes from spline.design:
- `dark orb` — atmospheric floating sphere
- `coin 3d` — spinning gold coin, finance-themed
- `abstract mesh dark` — cursor-reactive mesh
- `grid warp tunnel` — cinematic depth effect

The Suspense boundary ensures the 3D WebGL scene loads lazily — the card renders immediately with the Sparkles effect while Spline streams in the background.

---

## Design Tokens

| Token         | Value                    | Usage                          |
|---------------|--------------------------|--------------------------------|
| Background    | `#060610`                | Page root                      |
| Surface       | `rgba(13,13,22,0.82)`    | Cards (glassmorphic)           |
| Border        | `rgba(255,255,255,0.07)` | Card borders                   |
| Indigo        | `#818cf8`                | Primary accent, glow, beam     |
| Emerald       | `#34d399`                | Income, positive               |
| Red           | `#f87171`                | Expense, danger                |
| Amber         | `#fbbf24`                | Admin role, pending            |
| Sky           | `#38bdf8`                | Viewer role, info              |
| Violet        | `#a78bfa`                | Insights accent                |
| Font Display  | Syne 700/800             | Headings, large amounts        |
| Font Body     | DM Sans 400–700          | Body text, labels, UI          |

---

## Assignment Checklist

- [x] `mockData.js` — 23 transactions, 14 categories, chart helpers
- [x] `FinanceContext.jsx` — full state management with role guard
- [x] `BentoGrid.jsx` — 4-card grid with all Aceternity effects + Recharts
- [x] `TransactionsTable.jsx` — TracingBeam, CRUD, search/filter/sort
- [x] `InsightsSection.jsx` — TextGenerateEffect, scroll-triggered, dynamic
- [x] `App.jsx` — full assembly with Suspense + skeleton fallbacks
- [x] Role-Based Access — Admin/Viewer at data + UI layer
- [x] Framer Motion — LiftCard, AnimatePresence, spring modals, stagger rows
- [x] Spline 3D — lazy Suspense integration documented
- [x] Responsive — hamburger drawer, stacked mobile Bento, collapsible sidebar
- [x] `README.md` — this document

---

*MIT License — Built for academic assignment purposes.*
*Stack: React 18 · Vite · Tailwind CSS · Aceternity UI · Framer Motion · Recharts · Spline*
