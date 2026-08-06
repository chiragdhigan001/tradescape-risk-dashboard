import Header from "./components/Header";
import AccountOverview from "./components/AccountOverview";
import PerformanceOverview from "./components/PerformanceOverview";
import RiskMonitor from "./components/RiskMonitor";

import { account, trades } from "./data/trades";

import { calculatePerformance } from "./utils/calculatePerformance";
import { calculateRisk } from "./utils/calculateRisk";
import TradeTable from "./components/TradeTable";
import EquityCurve from "./components/EquityCurve";

function App() {
  const performance = calculatePerformance(trades);

  const risk = calculateRisk(account, trades);

  const balanceMatches =
  risk.calculatedBalance === account.currentBalance;

if (!balanceMatches) {
  console.warn(
    "Calculated balance does not match supplied current balance."
  );
}

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        <div className="dashboard-intro">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Trading Dashboard</h1>
            <p>Monitor your performance and account risk limits.</p>
          </div>
        </div>

        <RiskMonitor risk={risk} />

        <AccountOverview account={account} />

        <PerformanceOverview performance={performance} />

        <EquityCurve
          trades={trades}
          startingBalance={account.startingBalance}
        />

        <TradeTable trades={trades} />
      </main>
    </div>
  );
}

export default App;
