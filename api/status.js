
import { createHmac } from "crypto";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  const apiKey = process.env.TOKOCRYPTO_API_KEY;
  const apiSecret = process.env.TOKOCRYPTO_API_SECRET;

  if (!apiKey || !apiSecret) {
    return res.status(500).json({
      connected: false,
      message: "API Tokocrypto belum dikonfigurasi"
    });
  }

  try {
    const timestamp = Date.now();
    const query = `timestamp=${timestamp}&recvWindow=5000`;

    const signature = createHmac("sha256", apiSecret)
      .update(query)
      .digest("hex");

    const url =
      `https://www.tokocrypto.com/open/v1/account/spot?${query}&signature=${signature}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "X-MBX-APIKEY": apiKey
      }
    });

    const result = await response.json();

    if (!response.ok || result.code !== 0) {
      return res.status(502).json({
        connected: false,
        message: "Autentikasi Tokocrypto gagal",
        details: result
      });
    }

    return res.status(200).json({
      connected: true,
      exchange: "Tokocrypto",
      mode: "SPOT",
      canTrade: result.data.canTrade === 1,
      message: "Koneksi Tokocrypto berhasil"
    });

  } catch (error) {
    return res.status(500).json({
      connected: false,
      message: "Gagal menghubungi Tokocrypto",
      details: error.message
    });
  }
}
