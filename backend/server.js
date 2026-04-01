import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Cloudflare Workers Proxy URL (bypass geo-restriction)
const GEMINI_PROXY_URL = process.env.GEMINI_PROXY_URL || null;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// --- State untuk Rate Limiting & Deadband Filter ---
let lastCallTime = 0;
let lastResponse = null;
let lastSensorData = null;

const COOLDOWN_MS = 60 * 1000; // 1 Menit cooldown

// Helper untuk mengecek perubahan signifikan (Deadband Filter)
function isDataChangedSignifikan(current, last) {
  if (!last) return true;
  
  const ammoniaDiff = Math.abs(current.ammonia_ppm - last.ammonia_ppm);
  const tdsDiff = Math.abs(current.tds_ppm - last.tds_ppm);
  const tempDiff = Math.abs(current.temperature_celsius - last.temperature_celsius);
  const phDiff = Math.abs(current.ph_level - last.ph_level);
  const turbidityDiff = Math.abs(current.turbidity_ntu - last.turbidity_ntu);

  return (ammoniaDiff > 0.1 || tdsDiff > 50 || tempDiff > 1.0 || phDiff > 0.5 || turbidityDiff > 5.0);
}

// Profil Lingkungan (Dynamic Context)
const environmentProfiles = {
  "Ikan Tropis": "Toleransi suhu 24-30°C, pH 6.5-7.5, TDS maksimal 400 ppm, Kekeruhan < 10 NTU. Amonia harus sedekat mungkin dengan 0.",
  "Ikan Koi": "Sangat butuh oksigen tinggi dan rentan terhadap Amonia. Suhu ideal 20-28°C, pH 7.0-8.0, TDS maksimal 300 ppm, Kekeruhan < 5 NTU.",
  "Aquascape": "Fokus pada tanaman air dan ikan kecil. Suhu ideal 22-28°C, pH cenderung asam (6.0-7.0), TDS bisa mencapai 500 ppm akibat pupuk cair."
};

// Fallback AI response generator
function generateFallbackAI(data, wqi, envType) {
  const ammonia = data?.ammonia_ppm || 0;
  const ph = data?.ph_level || 7;
  const temp = data?.temperature_celsius || 25;
  
  let status = "AMAN";
  if (wqi < 50) status = "KRITIS";
  else if (wqi < 80) status = "WASPADA";
  
  return {
    status_level: status,
    risk_percentage: Math.max(0, Math.min(100, 100 - wqi)),
    narrative_analysis: `WQI saat ini ${wqi}/100. Amonia: ${ammonia}ppm, pH: ${ph}, Suhu: ${temp}°C.`,
    predictive_insight: wqi < 60 ? "Tren menunjukkan kualitas air menurun, perlu tindakan segera." : "Kondisi stabil.",
    root_cause_analysis: ammonia > 0.5 ? "Amonia tinggi - perlu cek sisa pakan dan filter." : "",
    recommended_actions: wqi < 60 ? ["Ganti 30% air", "Cek filter", "Kurangi pakan"] : ["Lanjutkan pemantauan rutin"]
  };
}

// Helper untuk call Gemini API via Cloudflare Proxy
async function callGeminiViaProxy(apiKey, model, prompt, systemInstruction) {
  // Model name mapping
  const modelName = model || "gemini-3.1-flash-lite-preview";
  
  // Build request body
  const requestBody = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.7,
    }
  };

  // Use Cloudflare Proxy if available, otherwise direct (will fail in ID)
  let url;
  if (GEMINI_PROXY_URL) {
    // Proxy mode
    url = `${GEMINI_PROXY_URL}/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  } else {
    // Direct mode (won't work from Indonesia)
    url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  }

  console.log(`[AI] Calling via ${GEMINI_PROXY_URL ? 'Cloudflare Proxy' : 'Direct'}`);

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  
  // Extract text from response
  if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
    return data.candidates[0].content.parts[0].text;
  }
  
  throw new Error('Invalid response format from Gemini API');
}

app.post("/api/analyze", async (req, res) => {
  const payload = req.body;
  const currentData = payload.current_data;
  const wqi = payload.wqi || 75;
  const envType = payload.environment_type || "Ikan Tropis";
  
  const apiKey = process.env.GEMINI_API_KEY;
  
  // If no API key or no proxy configured, use fallback immediately
  if (!apiKey || apiKey === '***') {
    console.log("[AI] No API key, using fallback");
    return res.json(generateFallbackAI(currentData, wqi, envType));
  }
  
  try {
    const envRules = environmentProfiles[envType] || environmentProfiles["Ikan Tropis"];

    const systemInstruction = `Anda adalah "AI Cloud Brain" untuk pemantauan akuarium. 

Karakteristik ${envType}: ${envRules}

Analisis data dan berikan respons JSON:
{
  "status_level": "AMAN"|"WASPADA"|"KRITIS",
  "risk_percentage": <0-100>,
  "narrative_analysis": "<kondisi saat ini>",
  "predictive_insight": "<prediksi>",
  "root_cause_analysis": "<akar masalah>",
  "recommended_actions": ["<tindakan 1>", "<tindakan 2>"]
}`;

    const prompt = JSON.stringify(payload, null, 2);
    console.log(`[AI] Analyzing for ${envType}...`);

    let responseText;
    
    try {
      responseText = await callGeminiViaProxy(apiKey, "gemini-3.1-flash-lite-preview", prompt, systemInstruction);
    } catch (apiError) {
      console.error("[AI] API Error (geo-restriction?):", apiError.message);
      // If geo-restriction or any error, use fallback
      return res.json(generateFallbackAI(currentData, wqi, envType));
    }

    console.log(`[AI] Raw response: ${responseText.substring(0, 100)}...`);
    
    // Parse the JSON response
    let jsonResponse;
    try {
      jsonResponse = JSON.parse(responseText);
    } catch (parseError) {
      // If response is not valid JSON, extract JSON from text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        jsonResponse = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response');
      }
    }
    
    console.log(`[AI] Parsed: ${jsonResponse.status_level}`);
    res.json(jsonResponse);
    
  } catch (error) {
    console.error("[AI] Fatal error:", error.message);
    // Always return fallback on any error
    res.json(generateFallbackAI(currentData, wqi, envType));
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`Gemini Proxy: ${GEMINI_PROXY_URL || 'DISABLED (will use fallback for ID)'}`);
});
