import {
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from "lucide-react";

import { formatCurrency } from "../utils/formatters";

function TradeTable({ trades = [] }) {
  // Handle missing or empty trade data
  if (trades.length === 0) {
    return (
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TRADES</p>
            <h2>Trade History</h2>
          </div>

          <span className="trade-count">0 trades</span>
        </div>

        <div className="empty-state">
          <p>No trades available.</p>
          <span>Trading activity will appear here.</span>
        </div>
      </section>
    );
  }

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TRADES</p>
          <h2>Trade History</h2>
        </div>

        <span className="trade-count">
          {trades.length}{" "}
          {trades.length === 1 ? "trade" : "trades"}
        </span>
      </div>

      <div className="table-container">
        <table className="trade-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Direction</th>
              <th>Result</th>
              <th>P&amp;L</th>
            </tr>
          </thead>

          <tbody>
            {trades.map((trade) => {
              const isProfit = trade.pnl > 0;
              const isLoss = trade.pnl < 0;

              // Default state is break-even
              let resultClass = "break-even";
              let resultText = "Break Even";
              let ResultIcon = Minus;

              // Profit
              if (isProfit) {
                resultClass = "profit";
                resultText = "Win";
                ResultIcon = ArrowUpRight;
              }

              // Loss
              if (isLoss) {
                resultClass = "loss";
                resultText = "Loss";
                ResultIcon = ArrowDownRight;
              }

              // Default P&L style is neutral
              let pnlClass = "pnl-neutral";

              if (isProfit) {
                pnlClass = "pnl-positive";
              }

              if (isLoss) {
                pnlClass = "pnl-negative";
              }

              return (
                <tr key={trade.id}>
                  <td>
                    <strong>{trade.asset}</strong>
                  </td>

                  <td>
                    <span
                      className={`direction ${trade.direction.toLowerCase()}`}
                    >
                      {trade.direction}
                    </span>
                  </td>

                  <td>
                    <span className={resultClass}>
                      <ResultIcon size={15} />
                      {resultText}
                    </span>
                  </td>

                  <td className={pnlClass}>
                    {isProfit ? "+" : ""}
                    {formatCurrency(trade.pnl)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TradeTable;