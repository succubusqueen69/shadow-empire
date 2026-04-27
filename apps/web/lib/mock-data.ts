export const marketBriefing = `
BTC is stable on the day while alt rotation remains selective.
Watchlist momentum is strongest in high-volume names.
On-chain activity suggests increased wallet clustering around recent movers.
Use paper trading before testing any live idea.
`.trim();

export const watchlist = [
  { symbol: "BTC", price: "$82,400", change: "+1.8%" },
  { symbol: "ETH", price: "$4,120", change: "+2.3%" },
  { symbol: "SOL", price: "$188", change: "-0.7%" },
  { symbol: "LINK", price: "$29.10", change: "+4.1%" }
];

export const wallets = [
  { label: "Smart Money 1", address: "0xA4...19f2", lastEvent: "Large swap into ETH" },
  { label: "Whale Tracker", address: "0xB7...8c44", lastEvent: "USDC transfer detected" },
  { label: "DEX Scout", address: "0xC1...3ab9", lastEvent: "LP movement on monitored pool" }
];

export const alerts = [
  { title: "BTC broke watch threshold", type: "price", time: "2m ago" },
  { title: "Tracked wallet moved 250k USDC", type: "wallet", time: "8m ago" },
  { title: "SOL volatility spike detected", type: "risk", time: "19m ago" }
];

export const paperPositions = [
  { symbol: "BTC", side: "Long", entry: 80120, current: 82400, pnl: "+2.85%" },
  { symbol: "ETH", side: "Long", entry: 3990, current: 4120, pnl: "+3.26%" },
  { symbol: "SOL", side: "Short", entry: 191, current: 188, pnl: "+1.57%" }
];
