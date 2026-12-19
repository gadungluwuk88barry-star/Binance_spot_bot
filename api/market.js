
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  try {
    const symbol = "BTCUSDT";

    const response = await fetch(
      `https://testnet.binance.vision/api/v3/ticker/24hr?symbol=${symbol}`
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data pasar");
    }

    const data = await response.json();

    return res.status(200).json({
      symbol,
      price: Number(data.lastPrice),
      change24h: Number(data.priceChangePercent),
      high24h: Number(data.highPrice),
      low24h: Number(data.lowPrice),
      volume: Number(data.volume),
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}
