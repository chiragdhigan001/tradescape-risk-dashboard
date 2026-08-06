export function calculateRisk(account, trades = []) {
  let equity = account.startingBalance;
  let peakEquity = account.startingBalance;

  let currentDayLoss = 0;

  trades.forEach((trade) => {
    equity += trade.pnl;

    if (equity > peakEquity) {
      peakEquity = equity;
    }

    if (trade.pnl < 0) {
      currentDayLoss += Math.abs(trade.pnl);
    }
  });

  const currentDrawdown = Math.max(
    peakEquity - equity,
    0
  );

  const remainingDrawdown = Math.max(
    account.maximumDrawdown - currentDrawdown,
    0
  );

  const remainingDailyLoss = Math.max(
    account.dailyLossLimit - currentDayLoss,
    0
  );

  const drawdownUsage =
    account.maximumDrawdown > 0
      ? (currentDrawdown / account.maximumDrawdown) * 100
      : 0;

  const dailyLossUsage =
    account.dailyLossLimit > 0
      ? (currentDayLoss / account.dailyLossLimit) * 100
      : 0;

  const highestRiskUsage = Math.max(
    drawdownUsage,
    dailyLossUsage
  );

  let status = "Safe";

  if (highestRiskUsage >= 100) {
    status = "At Risk";
  } else if (highestRiskUsage >= 70) {
    status = "Approaching Limit";
  }

  return {
    calculatedBalance: equity,
    peakEquity,
    currentDrawdown,
    remainingDrawdown,
    currentDayLoss,
    remainingDailyLoss,
    drawdownUsage,
    dailyLossUsage,
    status,
  };
}