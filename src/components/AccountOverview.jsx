import MetricCard from "./MetricCard";
import { formatCurrency } from "../utils/formatters";

function AccountOverview({ account }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ACCOUNT</p>
          <h2>Account Overview</h2>
        </div>
      </div>

      <div className="metric-grid">
        <MetricCard
          title="Starting Balance"
          value={formatCurrency(account.startingBalance)}
        />

        <MetricCard
          title="Current Balance"
          value={formatCurrency(account.currentBalance)}
        />

        <MetricCard
          title="Maximum Drawdown"
          value={formatCurrency(account.maximumDrawdown)}
        />

        <MetricCard
          title="Daily Loss Limit"
          value={formatCurrency(account.dailyLossLimit)}
        />
      </div>
    </section>
  );
}

export default AccountOverview;