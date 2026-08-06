import MetricCard from "./MetricCard";
import { formatCurrency } from "../utils/formatters";

function PerformanceOverview({ performance }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PERFORMANCE</p>
          <h2>Trading Performance</h2>
        </div>
      </div>

      <div className="metric-grid performance-grid">
        <MetricCard
          title="Total P&L"
          value={formatCurrency(performance.totalPnl)}
          variant={
            performance.totalPnl >= 0
              ? "positive"
              : "negative"
          }
        />

        <MetricCard
          title="Winning Trades"
          value={performance.winningTrades}
        />

        <MetricCard
          title="Losing Trades"
          value={performance.losingTrades}
        />

        <MetricCard
          title="Win Rate"
          value={`${performance.winRate.toFixed(1)}%`}
        />

        <MetricCard
          title="Largest Win"
          value={formatCurrency(performance.largestWin)}
          variant="positive"
        />

        <MetricCard
          title="Largest Loss"
          value={formatCurrency(performance.largestLoss)}
          variant="negative"
        />
      </div>
    </section>
  );
}

export default PerformanceOverview;