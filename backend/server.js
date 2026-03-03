import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/analyze', async (req, res) => {
  try {
    const payload = req.body;
    
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: `Anda adalah Asisten Pakar Akuakultur yang terintegrasi dengan sistem pemantauan air IoT. Anda menerima data JSON berisi profil akuarium dan parameter air (Suhu, pH, DO, Amonia, TDS, Salinitas).
Analisis data tersebut dengan kriteria kritis berikut:
* Amonia di atas 0.2 ppm sudah berbahaya, dan toksisitas amonia meningkat drastis jika Suhu dan pH tinggi.
* Kenaikan TDS menandakan penumpukan kotoran organik atau kebutuhan perawatan filter.

Berikan respons HANYA dalam format JSON baku berikut:
{
  "status_level": "AMAN" | "WASPADA" | "KRITIS",
  "risk_percentage": <0-100>,
  "narrative_analysis": "<Penjelasan singkat, ramah, dan tidak kaku tentang kondisi air>",
  "recommended_actions": ["<Tindakan praktis 1>", "<Tindakan praktis 2>"]
}`
    });

    const prompt = JSON.stringify(payload, null, 2);
    
    const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json",
        }
    });
    
    const responseText = result.response.text();
    const jsonResponse = JSON.parse(responseText);

    res.json(jsonResponse);
  } catch (error) {
    console.error("Error analyzing data:", error);
    res.status(500).json({ error: "Failed to analyze data" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});