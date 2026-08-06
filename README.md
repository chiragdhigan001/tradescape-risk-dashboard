# 📊 Tradescape — Trader Risk Dashboard

A responsive trader risk dashboard built for the Tradescape Full Stack Developer assignment. It gives a trader a fast, at-a-glance read on account performance and — more importantly — how close they are to breaching their account risk limits.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=flat-square)
![No Backend](https://img.shields.io/badge/Backend-None_(mock_data)-lightgrey?style=flat-square)

**🔗 Live Demo:** https://tradescape-risk-dashboard-48p2.onrender.com/

---

## 🎯 Why This Dashboard

Most trading dashboards show a trader what already happened. This one is built around a sharper question:

> *Am I currently in danger of violating my account rules?*

Every metric on screen is calculated live from the supplied trade data — nothing is hardcoded — so the dashboard stays accurate as the underlying data changes.

### ⚡ At a Glance

| | |
|---|---|
| 💼 **Account Overview** | Balance, drawdown & loss limits |
| 📈 **Performance** | Win rate, P&L, largest win/loss |
| 🚨 **Risk Monitor** | Live 🟢🟡🔴 breach detection |
| 📉 **Equity Curve** | Visual account growth over time |
| 📋 **Trade Log** | Full trade history, color-coded |

---

## 🧭 What It Shows

### 💼 Account Overview
- Starting Balance
- Current Balance
- Maximum Drawdown
- Daily Loss Limit

### 📈 Trading Performance
Calculated dynamically from trade data:
- Total P&L
- Winning / Losing Trade counts
- Win Rate
- Largest Winning Trade / Largest Losing Trade

### 🚨 Risk Monitor
The core of the dashboard. It surfaces:
- Current Drawdown
- Remaining Drawdown
- Current Session Loss
- Remaining Daily Loss Limit

Risk is classified into three states, driven by whichever rule currently has the highest usage:

| Limit Usage | Status |
|---|---|
| Below 70% | 🟢 Safe |
| 70% – 99.99% | 🟡 Approaching Limit |
| 100%+ | 🔴 At Risk |

### 📋 Trade History
A structured table of every supplied trade — asset, direction, result, and P&L — with profit, loss, and break-even trades visually distinguished.

---

## ✨ Beyond the Spec: Equity Curve

I added an **Equity Curve** that wasn't explicitly requested. Total P&L tells a trader the final result but hides the path to get there. The equity curve makes periods of profit, drawdown, and recovery visible at a glance — giving the trader extra context without adding clutter to the core dashboard.

---

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | React (Vite) |
| Charts | Recharts |
| Icons | Lucide React |
| Styling | CSS |

No backend or database — the assignment specifies mock trade data, so calculations run entirely client-side.

---

## 🏗️ Architecture

Calculation logic is kept separate from presentation: UI components render state, and pure utility functions own the math. This keeps components focused and makes the risk/performance logic independently testable.

```text
src/
├── components/
│   ├── AccountOverview.jsx
│   ├── EquityCurve.jsx
│   ├── Header.jsx
│   ├── MetricCard.jsx
│   ├── PerformanceOverview.jsx
│   ├── RiskMonitor.jsx
│   └── TradeTable.jsx
│
├── data/
│   └── trades.js
│
├── utils/
│   ├── calculatePerformance.js
│   ├── calculateRisk.js
│   └── formatters.js
│
├── App.jsx
├── index.css
└── main.jsx
```

---

## ▶️ Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/chiragdhigan001/tradescape-risk-dashboard.git

# 2. Enter the project
cd tradescape-risk-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Create a production build
npm run build
```

---

## ✅ Verifying the Numbers

Starting account state:

```text
Starting Balance:    $100,000
Maximum Drawdown:     $10,000
Daily Loss Limit:      $5,000
```

The supplied trades produce a total P&L of **+$3,250**:

```text
$100,000 + $3,250 = $103,250
```

— which matches the supplied current account balance, confirming the calculations are consistent with the source data.

**Drawdown logic:**

```text
Current Drawdown   = Peak Equity - Current Equity
Remaining Drawdown = Maximum Drawdown - Current Drawdown
```

Current session losses are compared against the daily loss limit the same way, to surface remaining daily loss capacity.

---

## 📝 Assumptions

- The supplied trades have no timestamps, so all trades are treated as belonging to the current trading session for daily-loss purposes.
- The **70% "Approaching Limit"** threshold is a product decision I made in the absence of a specified warning threshold.

## 🧪 Edge Cases Handled

- Empty trade data
- No winning trades / no losing trades
- Break-even trades
- Zero-value risk limits
- Risk usage exceeding 100%
- Progress values exceeding the visual progress-bar range

---

## 💡 Product Thinking

**What is drawdown in trading?**
The decline in account equity from a previous peak to the current level. If an account peaks at $105,000 and falls to $102,000, the current drawdown is $3,000.

**Why show remaining drawdown instead of just P&L?**
P&L tells a trader their overall result. Remaining drawdown tells them how much further loss the account can absorb before hitting its limit. A trader can be profitable overall and still be close to a drawdown breach after falling from a prior peak — remaining drawdown is the number that actually matters for immediate risk management.

**Given another day, what would I improve?**
- Add timestamps so daily loss is calculated against real trading-day boundaries, not the whole dataset
- Trade filtering by asset and direction
- Performance breakdown by asset
- Historical risk visualization over time
- Automated tests for the calculation utilities
- Additional accessibility passes

---

## 📱 Responsive Design

Built to work across desktop, laptop, tablet, and mobile. Cards reflow at smaller breakpoints; the trade table stays horizontally scrollable rather than breaking layout on narrow screens.

---

## 👤 Author

**Chirag** — [GitHub](https://github.com/chiragdhigan001) · [Portfolio](https://chiragdev.onrender.com)
