export function calculatePerformance(trades = []) {
  if (trades.length === 0) {
    return {
      totalPnl: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      largestWin: 0,
      largestLoss: 0,
    };
  }

  const totalPnl = trades.reduce(
    (sum, trade) => sum + trade.pnl,
    0
  );

  const wins = trades.filter((trade) => trade.pnl > 0);
  const losses = trades.filter((trade) => trade.pnl < 0);

  const winRate = (wins.length / trades.length) * 100;

  const largestWin =
    wins.length > 0
      ? Math.max(...wins.map((trade) => trade.pnl))
      : 0;

  const largestLoss =
    losses.length > 0
      ? Math.min(...losses.map((trade) => trade.pnl))
      : 0;

  return {
    totalPnl,
    winningTrades: wins.length,
    losingTrades: losses.length,
    winRate,
    largestWin,
    largestLoss,
  };
}