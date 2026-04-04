# FinSight — Finance Dashboard

> A premium, feature-rich personal finance dashboard built as a Frontend Developer Intern assignment. Designed to showcase modern frontend engineering — beautiful UI, smooth animations, real data visualizations, and clean architecture.

---

## Live Preview

```bash
npm run dev → http://localhost:3000
```

---

## Screenshots

### 🏠 Dashboard
![Dashboard](https://placehold.co/1200x650/0a0a1a/8b5cf6?text=FinSight+Dashboard+Overview)

The main dashboard greets users with 4 animated stat cards, a balance trend area chart, spending breakdown donut chart, financial health score ring, cash flow widget, weekly sparklines per category, and a recent transactions list.

### 💳 Transactions
![Transactions](https://placehold.co/1200x650/0a0a1a/06b6d4?text=Transactions+Page)

Full transaction list with live search, category/type filters, sort controls, and group-by-date view. Admins can add, edit, and delete transactions via a polished spring-animated modal.

### 📊 Insights
![Insights](https://placehold.co/1200x650/0a0a1a/10b981?text=Insights+%26+Analytics)

Advanced analytics: monthly income vs expense bar chart, spending heatmap calendar, category trend lines, budget vs actual progress bars, and a 6-month savings projection area chart.

### 🎯 Budget
![Budget](https://placehold.co/1200x650/0a0a1a/f59e0b?text=Budget+Manager)

Set monthly budgets per category (Admin only). Animated circular SVG progress rings color-coded green → yellow → red as spending approaches or exceeds the budget.

---

## Features

### Core Requirements
| Feature | Detail |
|---|---|
| **Dashboard Overview** | Balance, Income, Expenses, Savings Rate stat cards + trend chart + donut chart |
| **Transactions** | Search, filter by category & type, sort, group by date, paginated list |
| **Insights** | Monthly comparison, spending heatmap, category trends, budget vs actual, savings projection |
| **Budget Manager** | Per-category monthly budgets with animated circular progress rings |
| **Role-Based UI** | Admin (full CRUD) vs Viewer (read-only) — switch via header toggle |
| **Dark / Light Mode** | Full theme support, persisted to localStorage |
| **State Persistence** | Transactions, role, budgets, and theme survive page refresh via localStorage |
| **Responsive Design** | Works on all screen sizes. Mobile has a bottom navigation bar |

### Design Highlights
- **Glassmorphism cards** — `backdrop-filter: blur`, semi-transparent borders
- **Framer Motion animations** — mount fade-in, hover lifts, spring sidebar, staggered list rows, modal spring-in
- **Animated counters** — monetary values count up from 0 on mount via `useCountUp` hook
- **Particle background** — 12 floating CSS keyframe particles
- **Gradient text** — purple → cyan on key headings
- **Glow on hover** — purple/cyan glowing card borders on hover
- **CSS ripple effect** — on interactive buttons
- **Mobile bottom nav** — fixed bottom bar with Dashboard / Transactions / Insights / Budget icons

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router) | 16.x |
| UI Library | React | 19.x |
| Styling | Tailwind CSS | 4.x |
| Animations | Framer Motion | 12.x |
| Charts | Recharts | 3.x |
| State Management | Zustand (with persist middleware) | 5.x |
| Icons | Lucide React | latest |
| Font | Inter (Google Fonts) | — |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Navigate to the project
cd fintech-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — auto-redirects to `/dashboard`.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
fintech-app/
├── app/                               # Next.js App Router pages
│   ├── layout.js                      # Root layout, metadata, font loading
│   ├── globals.css                    # Global styles, CSS animations, particles
│   ├── page.js                        # Root → redirects to /dashboard
│   ├── dashboard/page.js              # Main dashboard page
│   ├── transactions/page.js           # Transaction management page
│   ├── insights/page.js               # Analytics & insights page
│   └── budget/page.js                 # Budget tracking page
│
├── components/
│   ├── layout/
│   │   ├── Layout.js                  # Shell: sidebar + header + main content
│   │   ├── Sidebar.js                 # Collapsible sidebar (240px ↔ 72px)
│   │   ├── Header.js                  # Top bar: page title, role switch, theme toggle
│   │   └── MobileBottomNav.js         # Fixed bottom nav for mobile
│   │
│   ├── dashboard/
│   │   ├── StatsCard.js               # Animated stat card with icon + count-up value
│   │   ├── BalanceTrendChart.js        # Recharts AreaChart (3-month balance)
│   │   ├── SpendingBreakdownChart.js   # Recharts donut chart + legend
│   │   ├── RecentTransactions.js       # Last 5 transactions list
│   │   ├── CashFlowWidget.js           # Animated income/expense split bar
│   │   ├── FinancialHealthScore.js     # SVG animated circular score ring
│   │   ├── WeeklySparklines.js         # SVG polyline sparklines per category
│   │   └── QuickStatsRow.js            # Largest txn / avg daily / days left
│   │
│   ├── transactions/
│   │   ├── TransactionList.js          # Main list with grouping & empty state
│   │   ├── TransactionRow.js           # Single row with edit/delete (admin only)
│   │   ├── TransactionFilters.js       # Search + category + type + sort controls
│   │   └── AddTransactionModal.js      # Spring-animated add/edit modal
│   │
│   ├── insights/
│   │   ├── MonthlyComparisonChart.js   # Grouped bar chart: income vs expenses
│   │   ├── SpendingTrends.js           # Category progress bars + observations
│   │   ├── SpendingHeatmap.js          # CSS-grid calendar heatmap
│   │   ├── CategoryTrendLines.js       # Multi-line chart (top 3 categories)
│   │   ├── BudgetVsActual.js           # Horizontal bars: budget vs actual
│   │   └── SavingsProjection.js        # Area chart with projected savings
│   │
│   └── ui/
│       ├── Badge.js                    # Category & type pill badges
│       ├── DarkModeToggle.js           # Animated dark/light toggle switch
│       └── RoleSwitch.js              # Admin / Viewer role selector
│
├── store/
│   └── useStore.js                    # Zustand store (transactions, filters, role, budgets, theme)
│
├── data/
│   └── mockData.js                    # 44 mock transactions + category config
│
├── hooks/
│   └── useCountUp.js                  # Cubic ease-out animated number counter
│
└── lib/
    └── utils.js                       # formatCurrency, formatDate helpers
```

---

## State Management

All app state lives in a single **Zustand** store at `store/useStore.js`, persisted to `localStorage` via the built-in `persist` middleware.

```
Store shape
├── transactions[]              All transaction records
├── searchQuery                 Active search string
├── filterCategory              Active category filter ('all' | category name)
├── filterType                  Active type filter ('all' | 'income' | 'expense')
├── sortBy                      Sort key ('date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc')
├── role                        Current role ('admin' | 'viewer')
├── darkMode                    Boolean theme flag
├── budgets{}                   Per-category monthly budget amounts
└── getFilteredTransactions()   Derived selector combining search + filter + sort
```

**Why Zustand?**
- No Context/Provider boilerplate
- Built-in `persist` middleware for localStorage sync
- Selector-based subscriptions prevent unnecessary re-renders
- Tiny bundle size (~1KB)

---

## Role-Based UI

Roles are simulated entirely on the frontend. Switch between roles using the **Admin / Viewer** toggle in the header.

| Capability | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Edit transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Edit budget amounts | ✅ | ❌ |

---

## Pages In Detail

### `/dashboard`
The overview page with staggered mount animations.

| Widget | Description |
|---|---|
| Stats Cards | Total Balance, Monthly Income, Monthly Expenses, Savings Rate — all count up from 0 on mount |
| Balance Trend | Recharts `AreaChart` with purple gradient fill, 3-month running balance |
| Spending Breakdown | Recharts `PieChart` (donut) with animated segments and custom legend |
| Financial Health Score | SVG `circle` with animated `stroke-dasharray`. Score = savings rate (40%) + expense ratio (40%) + diversification (20%) |
| Cash Flow Widget | Animated horizontal split bar showing income vs expense share |
| Weekly Sparklines | SVG polyline per category from last 7 days of data |
| Quick Stats Row | Largest single transaction, average daily spend, days remaining in month |
| Recent Transactions | Last 5 transactions with category color badges |

### `/transactions`

| Feature | Detail |
|---|---|
| Live search | Filters on `description` field — case-insensitive substring |
| Category filter | Dropdown limited to active categories |
| Type pills | All / Income / Expense toggle |
| Sort | Newest, Oldest, Highest Amount, Lowest Amount |
| Group by Date | Toggle to group rows: Today / Yesterday / This Week / Earlier |
| Stagger animation | Rows slide in from left with 50ms stagger delay |
| Admin mode | Edit and Delete buttons per row, "+ Add" button in header |
| Add/Edit Modal | Spring-animated overlay with category icon grid picker |

### `/insights`

| Section | Description |
|---|---|
| KPI Cards | Top spending category, avg monthly expenses, income trend (% MoM change), total transactions analyzed |
| Monthly Comparison | Grouped bar chart: income vs expenses for Jan / Feb / Mar |
| Spending Heatmap | CSS grid calendar. Each day cell intensity-colored by spend amount. Month switcher + hover tooltip |
| Category Trend Lines | Recharts `LineChart` — top 3 spending categories over 3 months |
| Budget vs Actual | Horizontal animated progress bars per category. Green < 70%, Yellow 70–90%, Red > 90% |
| Savings Projection | Recharts `AreaChart` — actual savings (Jan–Mar) + dashed projected trend for 6 months |

### `/budget`

- Big total budget circular progress ring at the top
- Per-category cards each with individual animated SVG rings
- Color thresholds: emerald (< 70%) → amber (70–90%) → rose (> 90%)
- **Admin**: click the pencil icon to edit any budget inline. Press Enter to save, Escape to cancel.
- **Viewer**: read-only with a lock notice

---

## Animations

| Animation | Implementation |
|---|---|
| Page/card mount | `initial={{ opacity: 0, y: 20 }}` → `animate={{ opacity: 1, y: 0 }}` |
| Staggered lists | `staggerChildren: 0.05` on Framer Motion parent variant |
| Sidebar collapse | `type: 'spring', stiffness: 300, damping: 30` |
| Modal open/close | Scale + opacity spring from center |
| Number counters | `useCountUp` hook using `requestAnimationFrame` + cubic ease-out |
| Health score ring | CSS `stroke-dashoffset` transition, 1.5s duration |
| Cash flow bar | CSS `width` transition from `0` → computed `%` on mount |
| Particle background | Pure CSS `@keyframes` float, 12 particles, varied delays and sizes |
| Card hover glow | CSS `box-shadow` transition, purple/cyan gradient |
| Button ripple | CSS `:active` pseudo-element — scale + opacity flash |

---

## Responsive Design

| Breakpoint | Behavior |
|---|---|
| `< 768px` (mobile) | Sidebar hidden, bottom nav visible, single-column layout |
| `768px–1024px` (tablet) | Sidebar collapsed to icons (72px), 2-column grids |
| `> 1024px` (desktop) | Full sidebar (240px), multi-column dashboard |

Mobile specifics:
- Fixed bottom navigation bar with safe-area inset padding
- Full-width transaction rows
- Swipe hint on transaction cards
- All tap targets ≥ 44px

---

## Color System

```
Background         #0a0a1a          Deep navy
Card surface       rgba(255,255,255,0.05) + backdrop-blur(20px)
Primary accent     #8b5cf6          Violet / purple
Secondary accent   #06b6d4          Cyan
Income / success   #10b981          Emerald
Expense / danger   #ef4444          Rose
Warning            #f59e0b          Amber
Text primary       #ffffff
Text muted         rgba(255,255,255,0.5)
Border             rgba(255,255,255,0.08)
```

Light mode inverts surface and text colors while preserving all accent colors.

---

## Mock Data

Located in `data/mockData.js`:

- **44 transactions** across January – March 2026
- **10 categories**: Food, Transport, Shopping, Entertainment, Health, Education, Utilities, Salary, Freelance, Investment
- Transaction shape: `{ id, description, amount, category, type, date }`

---

## Assignment Requirements Checklist

| Requirement | Status |
|---|---|
| Dashboard overview with summary cards | ✅ |
| Time-based visualization (balance trend chart) | ✅ |
| Categorical visualization (spending donut chart) | ✅ |
| Transaction list with date, amount, category, type | ✅ |
| Filtering | ✅ |
| Sorting & search | ✅ |
| Role-based UI (Admin / Viewer) | ✅ |
| Insights section | ✅ |
| Highest spending category | ✅ |
| Monthly comparison | ✅ |
| State management (Zustand) | ✅ |
| Responsive design | ✅ |
| Empty state handling | ✅ |
| **Optional: Dark mode** | ✅ |
| **Optional: Local storage persistence** | ✅ |
| **Optional: Animations & transitions** | ✅ |
| **Optional: Advanced filtering & grouping** | ✅ |

---

*Built with Next.js · Tailwind CSS · Framer Motion · Recharts · Zustand*
