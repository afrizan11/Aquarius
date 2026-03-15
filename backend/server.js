import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- State untuk Rate Limiting & Deadband Filter ---
let lastCallTime = 0;
let lastResponse = null;
let lastSensorData = null;

const COOLDOWN_MS = 60 * 1000; // 1 Menit cooldown

// Helper untuk mengecek perubahan signifikan (Deadband Filter)
function isDataChangedSignificantly(current, last) {
  if (!last) return true;
  
  const ammoniaDiff = Math.abs(current.ammonia_ppm - last.ammonia_ppm);
  const tdsDiff = Math.abs(current.tds_ppm - last.tds_ppm);
  const tempDiff = Math.abs(current.temperature_celsius - last.temperature_celsius);
  const phDiff = Math.abs(current.ph_level - last.ph_level);
  const turbidityDiff = Math.abs(current.turbidity_ntu - last.turbidity_ntu);

  // Jika perubahannya lebih dari ambang batas ini, anggap signifikan
  return (ammoniaDiff > 0.1 || tdsDiff > 50 || tempDiff > 1.0 || phDiff > 0.5 || turbidityDiff > 5.0);
}

// Profil Lingkungan (Dynamic Context)
const environmentProfiles = {
  "Ikan Tropis": "Toleransi suhu 24-30°C, pH 6.5-7.5, TDS maksimal 400 ppm, Kekeruhan < 10 NTU. Amonia harus sedekat mungkin dengan 0.",
  "Ikan Koi": "Sangat butuh oksigen tinggi dan rentan terhadap Amonia. Suhu ideal 20-28°C, pH 7.0-8.0, TDS maksimal 300 ppm, Kekeruhan < 5 NTU.",
  "Aquascape": "Fokus pada tanaman air dan ikan kecil. Suhu ideal 22-28°C, pH cenderung asam (6.0-7.0), TDS bisa mencapai 500 ppm akibat pupuk cair."
};

app.post("/api/analyze", async (req, res) => {
  try {
    const payload = req.body;
    const currentData = payload.current_data;
    const envType = payload.environment_type || "Ikan Tropis";
    
    const envRules = environmentProfiles[envType] || environmentProfiles["Ikan Tropis"];

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-flash-lite-preview",
      systemInstruction: `Anda adalah "AI Cloud Brain" (Sistem Analitik Pakar IoT) untuk pemantauan akuarium pintar. 

[KONTEKS LINGKUNGAN: ${envType}]
Karakteristik: ${envRules}

[TUGAS ANDA]
Anda menerima data sensor saat ini (JSON) dan array data historis untuk melihat TREN.
Analisis data dengan kriteria kritis berikut:
1. PREDICTIVE ANALYTICS: Analisis array historis (jika ada) untuk melihat apakah parameter memburuk seiring waktu. Berikan prediksi kapan WQI akan kritis (Time-to-Critical).
2. ROOT CAUSE ANALYSIS (RCA): Jika WQI buruk atau terjadi anomali, deteksi akar masalahnya berdasarkan korelasi. 
   - Contoh RCA: Jika TDS naik tajam tapi amonia stabil -> "Filter mekanik kotor / mampat". 
   - Contoh RCA: Jika Amonia naik dan pH naik -> "Sisa pakan membusuk, bakteri nitrifikasi gagal mengurai".
3. Lakukan kalkulasi risiko dari 0 (Aman) hingga 100 (Sangat Bahaya).

Berikan respons HANYA dalam format JSON baku berikut:
{
  "status_level": "AMAN" | "WASPADA" | "KRITIS",
  "risk_percentage": <0-100>,
  "narrative_analysis": "<Penjelasan singkat tentang kondisi air saat ini>",
  "predictive_insight": "<Prediksi masa depan berdasarkan tren, misal: 'Amonia naik 0.1ppm/jam, WQI diprediksi anjlok dalam 5 jam ke depan.' Kosongkan jika stabil.>",
  "root_cause_analysis": "<Akar masalah dari anomali/kondisi buruk saat ini. Kosongkan jika WQI baik.>",
  "recommended_actions": ["<Tindakan praktis 1>", "<Tindakan praktis 2>"]
}`,
    });

    const prompt = JSON.stringify(payload, null, 2);

    console.log(`Calling Gemini API for ${envType}...`);
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const responseText = result.response.text();
    const jsonResponse = JSON.parse(responseText);

    res.json(jsonResponse);
  } catch (error) {
    console.error("Error analyzing data:", error);
    
    // Check if it's a rate limit error (429) from Google API
    if (error.status === 429 || (error.message && error.message.includes("429"))) {
      return res.status(429).json({ 
        error: "Quota API limit tercapai. Silakan coba beberapa saat lagi.",
        isRateLimit: true
      });
    }
    
    res.status(500).json({ error: "Gagal menganalisis data AI. Terjadi kesalahan pada server." });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port} (Dynamic Context & Predictive Mode)`);
});
