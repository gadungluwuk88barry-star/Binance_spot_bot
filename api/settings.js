
let settings = {
  capital: 100,
  stopLoss: 1,
  takeProfit: 2,
  tradeAmount: 10,
  maxDailyLoss: 3,
  maxOpenTrades: 1
};

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    return res.status(200).json(settings);
  }

  if (req.method === "POST") {
    const {
      capital,
      stopLoss,
      takeProfit,
      tradeAmount,
      maxDailyLoss,
      maxOpenTrades
    } = req.body || {};

    const values = [
      capital, stopLoss, takeProfit,
      tradeAmount, maxDailyLoss, maxOpenTrades
    ];

    if (
      !values.every(Number.isFinite) ||
      capital <= 0 ||
      stopLoss <= 0 ||
      takeProfit <= 0 ||
      tradeAmount <= 0 ||
      tradeAmount > capital ||
      maxDailyLoss <= 0 ||
      maxOpenTrades < 1 ||
      !Number.isInteger(maxOpenTrades)
    ) {
      return res.status(400).json({
        error: "Pengaturan tidak valid"
      });
    }

    settings = {
      capital,
      stopLoss,
      takeProfit,
      tradeAmount,
      maxDailyLoss,
      maxOpenTrades
    };

    return res.status(200).json({
      success: true,
      settings
    });
  }

  return res.status(405).json({
    error: "Method not allowed"
  });
}
