# Product Requirements Document (PRD) v2.0

**Project Name:** Advanced Web-Based IoT Aquarium Simulator & AI Risk Predictor
**Project Type:** Fullstack Web Application
**Design Philosophy:** Bersih (*Clean*), modern, *eye-catching*, namun simpel dan mudah dimodifikasi (*easily editable*). **Dilarang** menggunakan elemen visual yang terlalu *"techy"*, kaku, atau bernuansa *hacker/cyber*. Gunakan warna-warna air, alam, dan tipografi yang ramah.

## 1. Tech Stack

* **Frontend:** React + Vite.
* **Styling:** Tailwind CSS (untuk pengaturan *layout* yang bersih dan *editable*) dipadukan dengan Motion (untuk animasi transisi yang halus).
* **Data Visualization:** Recharts (pilih *style* grafik yang minimalis, hilangkan garis *grid* latar belakang yang tidak perlu).
* **Backend:** Node.js + Express (berfungsi sebagai API Gateway yang aman).
* **Generative AI:** Google Gemini API (untuk analisis pakar).

## 2. System Architecture & Data Flow

1. **Input (Simulator):** Pengguna mengatur nilai parameter fisik dan kimia air melalui *slider* interaktif pada antarmuka web.
2. **State Management:** React menyimpan nilai *slider* dan memperbarui grafik visual secara *real-time*.
3. **Trigger AI Analysis:** *Frontend* mengirim *payload* data JSON secara berkala (atau saat ada perubahan drastis) ke *Backend*.
4. **AI Processing:** *Backend* meneruskan *payload* ke LLM. AI bertindak sebagai pakar akuakultur yang menganalisis korelasi antar parameter (misal: suhu tinggi + amonia = mematikan).
5. **Output:** Respons AI ditampilkan di UI dalam bentuk teks naratif yang mudah dibaca oleh orang awam.

## 3. Core Features & UI Components

### A. Panel Kontrol Simulator (Kiri/Sidebar)

Panel ini menggantikan sensor fisik. Desain *slider* harus modern (misal: *track* tebal dengan *thumb* yang halus).

* **Environment Toggle:** *Switch* untuk memilih "Air Tawar (Freshwater)" atau "Air Laut (Saltwater)". Mengubah *toggle* ini akan memunculkan/menyembunyikan *slider* Salinitas.
* **Parameter Fisik:**
* **Suhu (°C):** *Slider* (Range: 20.0 - 40.0).
* **TDS (ppm):** *Slider* (Range: 0 - 1000). Untuk simulasi kebersihan kapas filter.


* **Parameter Kimia:**
* **pH Level:** *Slider* (Range: 0.0 - 14.0).
* **DO (Dissolved Oxygen) (mg/L):** *Slider* (Range: 0.0 - 10.0).
* **Amonia (NH3) (ppm):** *Slider* (Range: 0.0 - 5.0). Parameter paling kritis.
* **Salinitas (ppt):** *Slider* (Range: 25.0 - 40.0) -> *Hanya muncul jika mode Air Laut aktif.*



### B. Dashboard Visualisasi (Tengah/Utama)

Fokus pada keterbacaan (*readability*). Hindari informasi yang terlalu padat.

* **Status Utama:** Indikator visual besar (Kartu/Badge) yang menunjukkan status keseluruhan: "Aman", "Waspada", atau "Kritis".
* **Gauge Meters:** Indikator setengah lingkaran berdesain minimalis untuk Suhu, pH, dan Amonia.
* **Minimalist Line Chart:** Grafik riwayat 1 menit terakhir untuk melihat tren.

### C. Panel Asisten AI (Kanan/Bawah)

Menampilkan hasil pemrosesan Generative AI.

* **Executive Summary:** Penjelasan naratif 1-2 kalimat (misal: "Kadar amonia mulai naik mencapai level beracun akibat filter yang kotor (TDS tinggi).")
* **Tindakan Prioritas:** Daftar periksa (*checklist*) yang dihasilkan AI (misal: "1. Ganti air 30% sekarang", "2. Cuci media filter mekanik").

## 4. Data Schema (JSON Contract)

Struktur *payload* yang dikirim dari *Frontend* ke *Backend API*:

```json
{
  "aquarium_profile": {
    "water_type": "freshwater",
    "capacity_liters": 100
  },
  "sensor_data": {
    "temperature_celsius": 29.5,
    "ph_level": 6.8,
    "dissolved_oxygen_mgL": 5.5,
    "ammonia_ppm": 0.5,
    "tds_ppm": 350,
    "salinity_ppt": 0
  },
  "trend": {
    "ammonia": "rising",
    "tds": "rising"
  }
}

```

## 5. GenAI System Prompt Strategy

*Prompt* ini mengatur agar AI merespons dalam format terstruktur dan memahami toksisitas parameter baru.

**System Prompt:**

> "Anda adalah Asisten Pakar Akuakultur yang terintegrasi dengan sistem pemantauan air IoT. Anda menerima data JSON berisi profil akuarium dan parameter air (Suhu, pH, DO, Amonia, TDS, Salinitas).
> Analisis data tersebut dengan kriteria kritis berikut:
> * Amonia di atas 0.2 ppm sudah berbahaya, dan toksisitas amonia meningkat drastis jika Suhu dan pH tinggi.
> * Kenaikan TDS menandakan penumpukan kotoran organik atau kebutuhan perawatan filter.
> 
> 
> Berikan respons HANYA dalam format JSON baku berikut:
> {
> "status_level": "AMAN" | "WASPADA" | "KRITIS",
> "risk_percentage": <0-100>,
> "narrative_analysis": "<Penjelasan singkat, ramah, dan tidak kaku tentang kondisi air>",
> "recommended_actions": ["<Tindakan praktis 1>", "<Tindakan praktis 2>"]
> }"
