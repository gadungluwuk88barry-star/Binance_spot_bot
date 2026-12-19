
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const apiKey = process.env.BINANCE_API_KEY;
  const apiSecret = process.env.BINANCE_API_SECRET;

  if (!apiKey || !apiSecret) {
    return res.status(500).json({
      connected: false,
      message: "API Key belum dikonfigurasi"
    });
  }

  try {
    const response = await fetch(
      "https://testnet.binance.vision/api/v3/time"
    );

    const data = await response.json();

    return res.status(200).json({
      connected: response.ok,
      mode: "SPOT TESTNET",
      serverTime: data.serverTime
    });
  } catch (error) {
    return res.status(500).json({
      connected: false,
      message: "Gagal menghubungi Binance Testnet"
    });
  }
}
