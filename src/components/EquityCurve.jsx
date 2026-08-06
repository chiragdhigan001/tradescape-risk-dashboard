import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { formatCurrency } from "../utils/formatters";

function EquityCurve({ trades, startingBalance }) {
  let balance = startingBalance;

  const data = [
    {
      name: "Start",
      balance,
    },
  ];

  trades.forEach((trade, index) => {
    balance += trade.pnl;

    data.push({
      name: `${trade.asset} ${index + 1}`,
      balance,
    });
  });

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ACCOUNT GROWTH</p>
          <h2>Equity Curve</h2>
        </div>

        <span className="feature-badge">
          Performance Trend
        </span>
      </div>

      <div className="chart-card">
        <div className="chart-summary">
          <div>
            <span>Starting Equity</span>
            <strong>
              {formatCurrency(startingBalance)}
            </strong>
          </div>

          <div>
            <span>Current Equity</span>
            <strong className="positive-text">
              {formatCurrency(balance)}
            </strong>
          </div>
        </div>

        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) =>
                  `$${(value / 1000).toFixed(0)}k`
                }
                domain={["dataMin - 1000", "dataMax + 1000"]}
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Equity",
                ]}
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />

              <Line
                type="monotone"
                dataKey="balance"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: "#3b82f6",
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default EquityCurve;