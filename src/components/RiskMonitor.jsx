import {
  ShieldCheck,
  TriangleAlert,
  ShieldAlert,
} from "lucide-react";

import { formatCurrency } from "../utils/formatters";

function RiskMonitor({ risk }) {
  const getStatusIcon = () => {
    if (risk.status === "At Risk") {
      return <ShieldAlert size={22} />;
    }

    if (risk.status === "Approaching Limit") {
      return <TriangleAlert size={22} />;
    }

    return <ShieldCheck size={22} />;
  };

  return (
    <section className="dashboard-section">
      <div className="section-heading risk-heading">
        <div>
          <p className="eyebrow">RISK MANAGEMENT</p>
          <h2>Account Risk</h2>
        </div>

        <div
          className={`risk-status ${risk.status
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {getStatusIcon()}
          {risk.status}
        </div>
      </div>

      <div className="risk-grid">
        <RiskItem
          title="Current Drawdown"
          value={formatCurrency(risk.currentDrawdown)}
          remaining={`${
            risk.drawdownUsage.toFixed(1)
          }% used`}
          percentage={risk.drawdownUsage}
        />

        <RiskItem
          title="Remaining Drawdown"
          value={formatCurrency(risk.remainingDrawdown)}
          remaining="Available before maximum drawdown"
        />

        <RiskItem
          title="Today's Loss"
          value={formatCurrency(risk.currentDayLoss)}
          remaining={`${
            risk.dailyLossUsage.toFixed(1)
          }% of daily limit`}
          percentage={risk.dailyLossUsage}
        />

        <RiskItem
          title="Daily Loss Remaining"
          value={formatCurrency(risk.remainingDailyLoss)}
          remaining="Available for current session"
        />
      </div>
    </section>
  );
}

function RiskItem({
  title,
  value,
  remaining,
  percentage,
}) {
  const safePercentage = Math.min(
    Math.max(percentage || 0, 0),
    100
  );

  return (
    <div className="risk-item">
      <p>{title}</p>

      <h3>{value}</h3>

      {percentage !== undefined && (
        <div className="progress">
          <div
            className="progress-value"
            style={{
              width: `${safePercentage}%`,
            }}
          />
        </div>
      )}

      <span>{remaining}</span>
    </div>
  );
}

export default RiskMonitor;