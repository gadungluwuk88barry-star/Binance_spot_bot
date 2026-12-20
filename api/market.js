
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  try {
    const url =
      "https://www.tokocrypto.site/api/v3/ticker/24hr?symbol=BTCUSDT";

    const response = await fetch(url);
    const body = await response.text();

    if (!response.ok) {
      return res.status(502).json({
        error: "Market API gagal",
        status: response.status,
        details: body
      });
    }

    const data = JSON.parse(body);

    return res.status(200).json({
      symbol: data.symbol,
      price: Number(data.lastPrice),
      change24h: Number(data.priceChangePercent),
      high24h: Number(data.highPrice),
      low24h: Number(data.lowPrice),
      volume: Number(data.volume),
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    return res.status(500).json({
      error: "Gagal mengambil data market",
      details: error.message
    });
  }
}
