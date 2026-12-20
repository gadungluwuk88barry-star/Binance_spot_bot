
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  try {
    const url =
      "https://www.tokocrypto.com/open/v1/market/ticker?symbol=BTC_USDT";

    const response = await fetch(url);
    const body = await response.text();

    if (!response.ok) {
      return res.status(502).json({
        error: "Tokocrypto menolak permintaan data",
        status: response.status,
        details: body
      });
    }

    const result = JSON.parse(body);

    if (result.code !== 0 || !result.data) {
      return res.status(502).json({
        error: "Data market Tokocrypto tidak tersedia",
        details: result
      });
    }

    const data = result.data;

    return res.status(200).json({
      symbol: "BTC_USDT",
      price: Number(data.close),
      change24h: Number(data.rose) * 100,
      high24h: Number(data.high),
      low24h: Number(data.low),
      volume: Number(data.vol),
      updatedAt: new Date().toISOString()
    });

  } catch (error) {
    return res.status(500).json({
      error: "Gagal menghubungi Tokocrypto",
      details: error.message
    });
  }
}
