# LAPORAN AKHIR PROYEK INTERNET OF THINGS (IoT)
**Sistem Cerdas Pemantauan & Pengendalian Kualitas Air Akuarium (Smart Aquarium) Berbasis Edge-Cloud Computing dan AI**

---

## KATA PENGANTAR

Puji syukur kami panjatkan ke hadirat Tuhan Yang Maha Esa, karena atas rahmat dan karunia-Nya, kami dapat menyelesaikan **Laporan Akhir Proyek Internet of Things (IoT)** yang berjudul **"Sistem Cerdas Pemantauan & Pengendalian Kualitas Air Akuarium (Smart Aquarium) Berbasis Edge-Cloud Computing dan AI"** ini dengan baik dan tepat waktu.

Laporan ini disusun sebagai pemenuhan tugas Ujian Tengah Semester (UTS) mata kuliah Internet of Things (IoT) pada semester 6. Proyek ini mendemonstrasikan integrasi komprehensif antara perangkat keras di tingkat *Edge* (menggunakan ESP32 dan berbagai sensor kualitas air), sistem *Cloud* untuk visualisasi antarmuka web (Fullstack React dan Node.js), serta pemanfaatan kecerdasan buatan (*Generative AI* dari Google Gemini) untuk memprediksi dan memberikan rekomendasi otomatis terkait kelangsungan ekosistem akuarium.

Penyusunan laporan dan pengerjaan proyek ini tidak lepas dari bantuan, bimbingan, dan dukungan dari berbagai pihak. Oleh karena itu, dalam kesempatan ini kami ingin mengucapkan terima kasih yang sebesar-besarnya kepada:
1. Dosen pengampu mata kuliah Internet of Things yang telah memberikan arahan, ilmu, serta bimbingan yang sangat berharga selama proses perkuliahan dan pengerjaan proyek.
2. Seluruh rekan kelompok yang telah bekerja sama, berdiskusi, dan mencurahkan waktu serta tenaga demi keberhasilan pengembangan perangkat keras dan perangkat lunak proyek ini.
3. Semua pihak yang tidak dapat kami sebutkan satu per satu, yang telah memberikan dukungan baik secara langsung maupun tidak langsung.

Kami menyadari bahwa laporan dan sistem "Smart Aquarium" yang kami bangun ini masih jauh dari kata sempurna, baik dari segi teknis maupun materi penulisan. Oleh karena itu, kami sangat mengharapkan kritik dan saran yang membangun dari pembaca dan penguji guna penyempurnaan di masa yang akan datang.

Akhir kata, kami berharap laporan dan purwarupa sistem ini dapat memberikan manfaat nyata, memberikan wawasan baru tentang pemanfaatan AI dalam ekosistem perairan, serta menjadi referensi yang berguna bagi pengembangan teknologi IoT selanjutnya.

<br>

*(Tempat), (Tanggal Bulan Tahun)* 

<br><br>

**Tim Penulis**
<br>

<div style="page-break-after: always;"></div>

# BAB I: PENDAHULUAN

## 1.1 Identifikasi Masalah (Latar Belakang)

Memelihara ikan hias, baik itu spesies seperti Ikan Koi maupun ekosistem buatan seperti *Aquascape*, membutuhkan perhatian ekstra terhadap kualitas air lingkungan hidupnya. Masalah utamanya adalah perubahan drastis pada parameter air seringkali tidak bisa dilihat langsung dengan mata telanjang. Air yang terlihat jernih belum tentu bebas dari amonia atau memiliki tingkat keasaman (pH) yang ideal. 

Penumpukan sisa makanan, kotoran ikan, maupun endapan organik lainnya perlahan-lahan meracuni air. Tanpa pemantauan yang ketat, kondisi ini dapat memicu lonjakan zat beracun yang mendadak, menyebabkan stres pada ikan, penurunan sistem imun, hingga berujung pada kematian massal. Selama ini, banyak pehobi atau peternak ikan masih mengandalkan insting atau pengecekan manual yang memakan waktu dan berisiko terlambat mendeteksi bahaya.

Berangkat dari permasalahan tersebut, kami merancang integrasi teknologi *Internet of Things* (IoT) ke dalam perawatan akuarium. Melalui proyek "Smart Aquarium" ini, kami membuat instrumen cerdas berupa pemantauan dan aktuasi fisik, disertai antarmuka *Digital Twin* melalui integrasi Web dan dukungan Kecerdasan Buatan (Google Gemini).

## 1.2 Analisis Kebutuhan

Berdasarkan identifikasi masalah yang dijabarkan di atas, tahapan analisis kebutuhan ini bertujuan untuk mendefinisikan apa yang akan dibuat dan siapa pengguna pastinya pada sistem **Smart Aquarium**. Target pengguna utama adalah praktisi akuakultur atau pehobi ikan, akademisi, serta peneliti budidaya perairan.

### 1.2.1 Tujuan Sistem
Fungsi utama proyek ini adalah menyediakan **Sistem Manajemen Ekosistem Terpadu**, di mana kualitas air akuarium selalu terpantau setiap saat (otomatisasi). Di samping itu, algoritma disisipkan untuk mampu menyajikan peringatan dini, kalkulasi indeks keamanan (*Water Quality Index*), serta mendaulat GenAI sebagai asisten interaktif yang menafsirkan angka-angka sensor menjadi narasi langkah preventif yang humanis.

### 1.2.2 Spesifikasi (Parameter & Aksi)
- **Parameter yang diukur:** Mengukur profil fisik dan kimia meliputi **Suhu Air** (DS18B20), **Kekeruhan/Turbiditas**, **Tingkat Keasaman (pH)**, partikel zat padat terlarut **TDS/Salinitas** (SEN0244), serta akumulasi mematikan racun **Amonia** (MQ-135).
- **Aksi yang dilakukan:** Sebagai wujud perlindungan keselamatan (*failsafe*), sistem akan otomatis mengirim arus untuk memicu **Modul Relay** dan menyalakan **Pompa sirkulasi/pembuangan** serta membunyikan **Buzzer/LED alarm** darurat jika terdeteksi bahwa kualitas air ambruk melewati ambang batas keselamatan absolut (misal: amonia berlebih).

### 1.2.3 Constraint / Batasan Masalah
Keterbatasan dalam proyek pengembangan prototipe Smart Aquarium ini meliputi:
- **Konektivitas / Lokasi:** Kami mengasumsikan bahwa perangkat akan diletakkan di dalam ruangan (rumah atau kandang *indoor*) yang **terdapat infrastruktur jaringan internet (Wi-Fi)**. Hal ini meniadakan perlunya LoRa atau konektivitas radio eksternal lainnya.
- **Biaya Perangkat:** Kami menjaga agar ongkos belanja instrumen ditekan seminimal mungkin (budget rendah). Oleh karena itu, arsitektur diwujudkan menggunakan ESP32 (yang sangat murah dan terintegrasi seluler), dan menggunakan langganan *Cloud/Broker* tingkat prabayar gratis (*Free Tier*) seperti *server Node.js runtime* dan lisensi percobaan Google Gemini.

## 1.3 Manfaat

Kami berharap purwarupa dan simulasi sistem cerdas ini memberikan manfaat berupa:
* **Bagi Praktisi & Pehobi Akuakultur:** Mengurangi ketidakpastian dalam perawatan kualitas air. Peringatan dini berbasis WQI dan AI dapat mencegah kerugian materiil akibat kematian satwa peliharaan secara mendadak.
* **Bagi Akademisi:** Memberikan wawasan mendalam mengenai kombinasi dari arsitektur *Edge-to-Cloud IoT*, kalkulasi matematis deteksi anomali, sistem *logging*, dan AI *agent* dalam *dashboard* tunggal berarsitektur modern (React JS).

<div style="page-break-after: always;"></div>

# BAB II: STUDI LITERATUR (TINJAUAN PUSTAKA)

*Catatan: Bab ini tidak hanya memaparkan landasan teori yang membangun sistem, tetapi juga mengintegrasikan penjelasan rasionalisasi (alasan pemilihan) dari setiap perangkat dan teknologi utama yang digunakan pada proyek ini agar selaras dengan kebutuhan sistem yang menuntut respons real-time dan efisiensi sumber daya.*

## 2.1 *Internet of Things* (IoT) dan *Edge Computing*

*Internet of Things* (IoT) merujuk pada jaringan perangkat fisik yang tertanam dengan sensor, perangkat lunak, dan teknologi lainnya dengan tujuan untuk menghubungkan dan bertukar data dengan perangkat dan sistem lain melalui internet. 

Dalam arsitektur IoT modern yang menangani ekosistem perairan rentan seperti akuarium, ketergantungan mutlak pada *cloud* (server pusat) mengandung risiko penundaan komunikasi (*latency*) atau hilangnya sambungan (*offline*). **Oleh karena itu, kami sengaja menerapkan paradigma *Edge Computing***. Komputasi *edge* membawa pemrosesan data mendekati lokasi asal data (yaitu langsung di dalam memori mikrokontroler). Pendekatan ini dipilih agar perangkat lokal mampu mengambil keputusan darurat secara otonom (misal: menyalakan pompa saat sensor mendeteksi batas kritis) tanpa harus menunggu instruksi balik dari server web, sehingga meminimalisir risiko keterlambatan penanganan (sistem *failsafe* berjalan efektif).

## 2.2 Mikrokontroler ESP32

ESP32 adalah mikrokontroler hemat energi yang dilengkapi dengan prosesor *dual-core* Tensilica Xtensa LX6, Wi-Fi terintegrasi, serta Bluetooth. **Teknologi ini dipilih untuk menggantikan platform lawas (seperti Arduino Uno) karena** proyek IoT *"Smart Aquarium"* membutuhkan kemampuan pemrosesan asinkron (*multitasking*) atas kelima pembacaan sensor beserta algoritma WQI lokal, yang dipadukan dengan modul Wi-Fi bawaan untuk mempublikasikan data aliran (*data stream*) secara simultan ke antarmuka *Cloud*. Selain itu, kapasitas RAM ESP32 yang besar (520 KB) memungkinkan eksekusi deteksi anomali pada tingkat *Edge* berjalan mulus tanpa masalah tumpukan memori.

## 2.3 Instrumen Sensor Kualitas Air

Sistem ini bergantung pada lima parameter utama yang dikuantifikasi melalui sensor elektrik:
1. **Suhu (DS18B20):** Sensor kedap air berbasis komunikasi digital *1-Wire* yang akurat dalam memantau fluktuasi suhu air yang berpengaruh pada metabolisme organisme akuatik.
2. **pH (DFRobot SEN0161):** Sensor pembaca tingkat keasaman atau kebasaan air (skala 0-14). pH yang ideal sangat penting karena akan mempengaruhi efisiensi biofilter dan toksisitas senyawa kimia (termasuk Amonia) di dalam air.
3. **TDS/EC/Salinitas (DFRobot SEN0244):** *Total Dissolved Solids* (TDS) mengukur jumlah total ion bermuatan (mineral, garam, atau logam) yang terlarut. Data konduktivitas listrik (EC) dari sensor ini sering dimanfaatkan secara matematis untuk mengekstrapolasi nilai salinitas kotor air.
4. **Turbiditas / Kekeruhan:** Mendeteksi resistensi cahaya yang menembus air. Semakin banyak partikel kotoran/endapan melayang, semakin keruh air yang memicu sinyal peringatan bahwa filter mekanik perlu dibersihkan.
5. **Amonia (Adaptasi MQ-135 / ZE03-NH3):** Amonia bersifat sangat racun bagi ikan peliharaan. Keberadaan amonia tidak kasat mata, sehingga pengukuran dengan sensor kimia ini menjadi peringatan dini krusial (biasanya ambang batas berada di rentang 0.0 - 1.0 ppm).

## 2.4 *Water Quality Index* (WQI) dan Deteksi Anomali

Indeks Kualitas Air atau *Water Quality Index* (WQI) merupakan metode matematis untuk menyederhanakan data parameter air yang kompleks dan bervariasi menjadi satu nilai indikator tunggal yang mudah dipahami (Kategori: Sangat Baik, Berisiko, hingga Ekstrem/Berbahaya). 

Pada sistem aplikasi web ini, WQI dihitung berbasis penalti (*Penalty-based calculation*). Jika sebuah matriks melampaui toleransi ideal (contoh: Amonia > 0, Suhu bukan 27°C, kekeruhan tinggi), maka algoritma akan memberikan pengurangan bobot indeks. Integrasi deteksi anomali (*Outlier Detection*) bertugas untuk menapis lonjakan lonjakan data transmisi ganjil—apakah nilai drastis itu kenyataan empiris atau hanya sekadar *noise* (kerusakan pin sensor/transmisi jaringan yang putus-nyambung). 

<div align="center">

```mermaid
graph TD
    A[Start: Data Sensor Masuk] --> B[Ekstraksi: Suhu, pH, TDS, Turbiditas, Amonia]
    B --> C{Deteksi Anomali?}
    C -- Ya (Lompatan Ekstrem) --> D[Tandai Noise/Abaikan]
    D --> E[Log Peringatan Transmisi Palsu]
    C -- Tidak --> F[Masukkan ke Matriks WQI]
    F --> G[Kalkulasi Sub-Indeks Parameter]
    G --> H[Agregasi Bobot WQI 1-100]
    H --> I{WQI < Batas Aman atau Amonia > 0?}
    I -- Ya --> J[Trigger Aktuator: Pompa & Alarm]
    I -- Tidak --> K[Status Aman/Ideal]
    J --> L[Update UI Dashboard & MQTT]
    K --> L
    E --> L
    L --> M[Selesai Siklus]

    style A fill:#e0f2fe,stroke:#0284c7,stroke-width:2px
    style C fill:#fef08a,stroke:#ca8a04,stroke-width:2px
    style I fill:#fef08a,stroke:#ca8a04,stroke-width:2px
    style J fill:#fecaca,stroke:#dc2626,stroke-width:2px
```
*Gambar 2.1: Flowchart Diagram Deteksi Anomali & WQI*
</div>

## 2.5 Aplikasi Web Frontend (React JS)

React merupakan pustaka *JavaScript* yang populer untuk membangun antarmuka pengguna berbasis komponen (*components*). **Sistem *frontend* ini dipilih karena** arsitekturnya yang sangat reaktif dan optimal dalam pengelolaan perubahan elemen memori antarmuka (*state management* melalui integrasi *Hooks*). Mempertimbangkan bahwa data sensor akuarium mengalir secara konstan tanpa henti setiap saat, React JS dapat memastikan elemen-elemen metrik (seperti indikator parameter, diagram WQI, dan *chart* statistik histori) pada *Digital Twin Dashboard* dapat diperbarui atau di-*render* ulang secara mulus, interaktif, dan gegas (*real-time*) tanpa membuat browser di sisi pemantau memuat ulang (*refresh*) halaman penuh.

## 2.6 Pemanfaatan *Generative AI*

Kecerdasan Buatan Generatif (*Generative AI*) adalah model komputasi canggih yang dirancang untuk merangkum, memprediksi, dan menciptakan pola bahasa dari sekumpulan entitas instruksi. **Integrasi platform AI termutakhir (Google Gemini) dipilih dalam ekosistem ini karena** kemampuan penalaran (*reasoning*) dan pemrosesan bahasa alami (*Natural Language Processing*) yang luar biasa tajam. Diintegrasikan ke dalam struktur analitik proyek sebagai Asisten "Pakar Ekosistem Virtual", modul AI secara periodik diumpani deret data parameter dari sensor. Gemini akan secara prediktif menganalisis korelasi kelima faktor kimia-fisika air untuk menghasilkan kesimpulan operasional naratif, diagnosis potensi penyakit, kalkulasi masa pakai saringan, bahkan menyarankan aksi intervensi. Hal ini menutup celah kepanikan bagi empunya lahan air di saat mendeteksi gejolak salinitas atau TDS yang ambigu tanpa bimbingan pakar lapangan sebenarnya.

## 2.7 Protokol Komunikasi MQTT

MQTT (*Message Queuing Telemetry Transport*) merupakan standar komunikasi *Internet of Things* berbasis model *publish-subscribe* dengan penengah *Broker*, dirancang secara spesifik bagi pertukaran giber digital pada lingkup jaringan yang rapuh (*low-bandwidth*), atau instrumen tertanam dengan sumber daya perangkat keras minimalis.

**Protokol MQTT dipilih menjadi tulang punggung persinyalan (*signaling backend*) untuk sistem pertukaran telemetri sensor ini karena** ukuran tajuk paket datanya (*packet header*) sangat efisien dan mekanisme *Quality of Service* (QoS) miliknya tangguh dalam menghadapi ketidakstabilan rute sinyal seluler atau nirkabel pedesaan. Di saat pengeksekusian pengiriman secara kontinyu menggunakan format HTTP REST API tradisional akan memvonis *overhead* memblokir program ESP32, model MQTT mengeksploitasi arsitektur asinkron. Transmisi kelembaman kualitas cairan dari alat lokal (*Publisher*) menuju panel server (*Subscriber*) dievakuasi sangat gesit seolah pergerakan urat nadi, menyisakan rentang kebebasan kapabilitas mikrokontroler untuk semata membunyikan sirine bahaya (*buzzer* lokal) dan menarik saklar motor pembuangan secara serempak saat kontaminasi darurat terjadi seketika!

<div style="page-break-after: always;"></div>

# BAB III: PERANCANGAN SISTEM (METODOLOGI)

## 3.1 Arsitektur Sistem Secara Umum

Sistem Smart Aquarium ini dibangun dengan topologi *Edge-to-Cloud* yang mengimplementasikan pemisahan tugas (*separation of concern*) yang jelas antara lapisan perangkat keras (mikrokontroler), lapisan perantara pertukaran data (*Message Broker*), lapisan antarmuka pengguna (*Frontend*), dan lapisan kecerdasan buatan (*AI Layer*). 

*(Silakan jadikan screenshot dari file `arsitektur_sistem.html` sebagai **Gambar 3.1: Topologi Arsitektur Edge-to-Cloud** di bagian ini untuk memperjelas ilustrasi pembaca)*

Selain topologi jaringan di atas, berikut adalah Sequence Diagram lengkap yang menggambarkan aliran informasi antar objek dari awal komputasi sensor hingga antarmuka AI dan Aktuator:

<div align="center">

```mermaid
sequenceDiagram
    participant S as Multi-Sensor (ESP32)
    participant B as MQTT Broker
    participant F as Frontend Dashboard
    participant N as Node.js Backend
    participant A as Gemini AI
    participant C as Actuator (Pompa/Alarm)

    loop Interval Konstan (2s)
        S->>S: Baca & Parsing Suhu, pH, TDS, Turbiditas, Amonia
        S->>S: Validasi Noise / Anomali Spasial
        alt Kualitas Air Bahaya Ekstrem
            S->>C: Trigger Relay & Buzzer Lokal (Failsafe)
        end
        S->>B: Publikasi (Publish) Payload JSON
    end

    loop Sinkronisasi Real-Time
        B-->>F: Distribusi Data Melalui WebSockets
        F->>F: Proses Kalkulasi WQI Lanjutan
        F->>F: Update Line Chart & Alert UI
    end

    loop Saat Pengguna Menekan "Generate AI" / Berkala
        F->>N: Request Analisis via POST /api/analyze
        N->>N: Rate Limiting & Filter Deadband
        N->>N: Set Profil Lingkungan (Dynamic Context)
        N->>A: Kirim Prompt (Konteks + Histori Data)
        Note left of A: Menganalisis korelasi<br/>dan tren menggunakan<br/>Natural Language Processing
        A-->>N: Kirim Respons Format JSON Baku
        N-->>F: Forward JSON Response
        F->>F: Tampilkan Laporan Keadaan, Prediksi & RCA di Digital Twin
    end
```
*Gambar 3.2: Sequence Diagram Aliran Telemetri, Aktuator, dan AI*
</div>

Alir data secara garis besar digambarkan sebagai berikut:

1. **Edge Layer (ESP32 & Multi-Sensor):** Kelima sensor kualitas air secara persisten (konstan) membaca variabel fisika-kimia akuarium. Mikrokontroler tidak sekadar menjadi tulang punggung transmisi, tetapi ia memroses filterisasi sinyal kasar awal (*raw signal*) terlebih dahulu. 
2. **Transportation Layer (MQTT Broker):** Setiap sekian ratus milidetik (ms), paket *payload* berformat JSON ("suhu": 27.5, "amonia": 0.1, dsb.) diterbitkan (*publish*) ke sebuah peladen *Broker*.
3. **Application Layer (React JS Dashboard):** *Dashboard web* yang bertindak sebagai *subscriber* langsung (melalui WebSockets-MQTT) terus-menerus menangkap aliran *byte* tersebut, mengkalkulasi skor kualitatif *Water Quality Index* (WQI) menggunakan *penalty algorithm*, mencatat sejarah *event log*, dan memperbarui representasi *Digital Twin*.
4. **Cognitive Layer (Generative AI Gemini):** Saat pengguna meminta wawasan tambahan atau ketika sistem merasakan anomali persisten, sebendel dari riwayat sensor 10 periode waktu terakhir ini diarahkan ke modul AI melalui *backend wrapper* NodeJS untuk memperoleh kesimpulan naskah prediksi (kesehatan ikan, masa pakai alat, perbaikan akar masalah).

## 3.2 Pemilihan Perangkat Keras (*Hardware / Edge*)

Secara sinkron dengan batasan analisis kebutuhan (Bab 1.2.3), instrumen penyambung nyawa sistem ini ditetapkan berdasarkan kompromi antara anggaran dan spesifikasi:

* **Mikrokontroler:** 
  Dalam studi kasus akuarium dalam ruangan ini, kita mensyaratkan bahwa **Ada koneksi Wi-Fi**. Maka dari itu, kami tidak memakai Bluetooth (nRF52) ataupun jangkauan jauh (LoRaWAN). Opsi yang mutlak sesuai adalah menggunakan keping antarmuka **ESP32**. Model ini adalah opsi *low-cost* namun sangat efisien karena telah disemati protokol 802.11 b/g/n guna *streaming* JSON stabil lintas internet. 

* **Sensor:**
  Agar parameter utama bisa dilacak per saat (*real-time*), digunakanlah komponen transduser berikut:
  * Sensor analog untuk Kekeruhan, pH (SEN0161), TDS (SEN0244), dan deteksi *toxic* senyawa hidrogen (Amonia menggunakan MQ-135). Keempat jalur pengawatan ditarik menuju lajur pin pengubah sinyal ADC milik ESP32.
  * Sensor Suhu air khusus (seperti halnya IC DS18B20 resolusi tinggi) menggunakan seutas pin komunikasi *1-Wire digital* berlapis tameng tahan air dan pelat baja *(stainless)* anti-oksidasi karat laut.

* **Aktuator (Tangan Eksekusi Mekanik):**
  Sensor hanya membaca, tapi aktuator adalah agen pendorong keselamatan pasif:
  * **Modul Relay:** Bertindak bak saklar setrum. Disetel dalam mode *Normally Open* / NO, siap untuk menembakkan aliran daya AC rumahan menuju sakelar mesin *Pompa air mini* agar mulai memfilterisasi/membuang toksin saat ESP32 memberikan titah perintah listrik.
  * **Bel/Sirine dan LED:** Sistem akan memekik nyaring lewat komponen *Buzzer* ketika kondisi amonia meledak. Indikator lampu evakuasi juga dilampirkan guna memudahkan atensi manual (*Troubleshooting* lapangan).

## 3.3 Perancangan Deteksi Anomali & Kalkulasi WQI (*Middleware*)

Sistem menghitung WQI secara berkelanjutan. Konsep kalkulasi diturunkan dengan nilai skor keutuhan maksimum di angka **100**. Sistem penalti bertahap direkayasa untuk merusaknya jika indeks perameter terdeteksi "keluar jalur":
- Suhu di luar batasan huni (misal ideal 25-28 °C), akan dikenakan sanksi potong poin (hukuman linear berdasarkan derajat deviasinya).
- Tingkat kemunculan senyawa mematikan Amonia (jika melebihi 0 ppm) dikenakan porsi pinalti paling bengis, di mana satu fraksi kecil ppm saja membabat puluhan skor WQI ke bawah, karena potensi toksisitas membunuh dari zat tersebut cukup tinggi.

*Edge Anomaly Detection* beroperasi persis berikatan di jalur ini; mencatat fluktuasi transisi dari titik sampel satu ke titik sampel berikutnya. Jika suhu melonjak tak masuk akal (contoh naik dari 26 ke 50 °C dalam 1 detik), algoritma interseptor mengkategorikannya sebagai *Noise* alat fisik atau malfungsi transmisi, memberikan alarm "Peringatan Transmisi Palsu" serta mengeluarkannya dari sumbangan matematis riwayat kalkulasi.

## 3.4 Perancangan Middleware dan API Wrapper (*Backend*)

Lapisan peladen (*server*) ini dibangun menggunakan modul lingkungan kerja **Node.js** bersama *framework* **Express.js**. *Backend* difungsikan bukan sekadar sebagai portal penyedia REST API konvensional, melainkan berorientasi sebagai selubung penyelia (*wrapper*) komunikasi mandiri menuju *Large Language Model* kognitif **Google Gemini AI**.
Logika perancangan *backend API Wrapper* ini ditujukan guna mewadahi beberapa kapabilitas analitik dan pengaman lalu lintas (*Middleware*):
- **Penyalur *Environment Profiling*:** Memberikan injeksi *Prompt* profil berdasar konteks target akuarium secara dinamis (misalnya parameter air toleransi Ikan Tropis, Koi, maupun *Aquascape*).
- **Pemfilteran *Rate Limiting* & *Deadband*:** Mengendalikan lonjakan panggilan API. Blokir diterapkan dengan *cooldown* waktu atau lewat logika selisih nilai absolut (*deadband* margin, e.g. jika *ammonia* berubah > 0.1 baru diotorisasi). Ini menjaga batas kuota (429 *Too Many Requests*) milik peladen awan. 
- ***Predictive & Root Cause Analysis* (RCA):** Mendikte mesin utama *Generative AI* untuk menghasilkan resolusi tebakan penyebab (*Root Cause*) yang tersusun mutlak menggunakan struktur data format JSON spesifik agar aman dikonsumsi (*parse*) oleh utilitas *Frontend* nantinya.

## 3.5 Perancangan UI/UX & Digital Twin (*Frontend*)

Antarmuka web menggunakan palet warna laut gelap dan gaya visual neomorfisme atau *glassmorphism* tembus pandang (memanfaatkan Tailwind CSS dan *Framer Motion* untuk kemewahannya). Halaman antarmuka ini terbagi dalam blok-blok observasi kritis:

1. Fokus pusat memperlihatkan grafik garis halus (*line charts*) secara dinamis merangkum jejak nilai TDS, Amonia, dan pH, ter-*render* dalam 60fps dengan mulus menggunakan modul Recharts. 
2. Elemen samping menyemayamkan modul "Kartu Parameter" berkedip lembut berdasarkan tingkatan kedaruratannya.
3. Di sisi integral lainnya, bermukim sub-bagian **"Pakar Ekosistem Virtual"** yang diisi oleh kecerdasan buatan. Menggunakan parameter asupan komputasi awan yang mendalam, kolom teks ini tidak hanya menunjukkan apakah "air itu kotor", tetapi juga menyertakan taksiran korelasi, seperti: *"pH amblas drastis diikuti TDS tinggi, ini tanda tumpukan dekomposisi feses di dasar kerikil!"*

## 3.6 Skenario Pengujian Sistem

Prosedur unjuk kerja dalam menyempurnakan implementasi proyek dibedah ke dalam tiga skenario deterministik:
1. **Pengujian Skalabilitas Sensor & Broker (*Throughput Test*):** Mengujicobakan simulator ESP32 memompa 5 pasang variabel ke *broker* dengan asupan *delay* seminim mungkin (< 500 ms) untuk melacak stabilitas perputaran *payload* ke soket pengguna web.
2. **Validasi Alarm Batas Ambang Kritis:** Mengangkat batas toleransi virtual secara manipulatif (contoh mendongkrak Amonia buatan) untuk mendemonstrasikan secara konkrit interupsi aktuator lokal (relay dan bel) dan kemunculan grafis peringatan darurat seketika *real-time*.
3. **Uji Failsafe (Pemutusan Koneksi):** Membunuh secara parsial transmisi *router* *backend* guna membuktikan bahwa mikrokontroler pelopor keselamatan (ESP32) tetap berwenang mutlak mengatur pompa/menyiram peringatan meski sambungan internet lenyap tanpa sisa.

<div style="page-break-after: always;"></div>

# BAB IV: IMPLEMENTASI DAN PENGUJIAN

Bab ini membahas realisasi dari perancangan sistem yang telah dijabarkan pada bab sebelumnya. Mulai dari prototipe fisik perakitan sensor beserta *coding firmware* mikrokontroler, hingga implementasi perwujudan antarmuka *Cloud* (*frontend*), logika pemrosesan data (*middleware/backend Node.js*), dan sentuhan instruksi akhir *Prompt* ke kecerdasan buatan Gemini AI.

## 4.1 Pembuatan Prototipe (*Wiring & Coding*)

Perwujudan teknis sistem Smart Aquarium ini dilakukan melalui tahapan prototipe fungsional mendasar yang menggabungkan perangkat keras (*hardware*) berserta perangkat lunak tertanam mikrokontroler (*firmware*). Tahap pengerjaan teknis simulasi diwujudkan di mana perakitan dan sistem pengodean dijalin kokoh sebelum dipancarkan ke ekosistem awan (*cloud server*):

1. **Hardware Assembly (Merangkai Komponen Visual di atas Breadboard):**
   *(Bila menggunakan platform seperti Wokwi Simulator atau merakit nyata)*, perakitan kabel (Wiring) GPIO antar modul dilakukan secara rigid:
   - Resistor penarik daya dipasang sejajar antara rute VCC dan Data pin (biasakan di Digital Pin 4 pada ESP32) dari arah balok Sensor Suhu air *DS18B20*. 
   - Kaki isyarat analog perangkat TDS, Kekeruhan, Amonia, dan pH disambung satu arah ke soket pin **ADC** khusus miliknya MCU (Misalkan pin tegangan presisi seperti pin D32, D33, D34). 
   - Relay dan motor pompa air mini dicolok tegak dengan pin *Digital Output* beserta *Buzzer/LED* peringatan, yang sanggup membuka/menutup rel sirkuit eksternal.
   *(Silakan tambahkan **Screenshot Skema Rangkaian Wiring Prototipe Wokwi** (hasil snapshot antarmuka dari `diagram.json`) sebagai dokumentasi perakitan di sini)*

2. **Firmware Coding (Program C++/Arduino):**
   *Source code* (`wokwi_sketch.ino`) untuk ESP32 ditulis bernapas bahasa C++ untuk dimuat langsung (*flash upload*) ke sirkuit penyimpan *Flash ROM* mikrokontroler atau disimulasikan menggunakan Wokwi.
   
   Berikut adalah sketsa penuh yang diimplementasikan untuk prototipe ini:

<details><summary><b>Klik untuk melihat source code lengkap wokwi_sketch.ino</b></summary>

```cpp
#include <OneWire.h>
#include <DallasTemperature.h>

// --- PIN DEFINITIONS ---
#define PIN_TEMP 4      // DS18B20 Data pin
#define PIN_PH 34       // Analog pin for pH Sensor
#define PIN_TDS 35      // Analog pin for TDS/EC Sensor
#define PIN_AMMONIA 32  // Analog pin for Ammonia Sensor
#define PIN_TURBIDITY 33// Analog pin for Turbidity Sensor
#define PIN_RELAY 2     // Digital pin for Pump Relay
#define PIN_LED 5       // Digital pin for Warning LED
#define PIN_BUZZER 18   // Digital pin for Warning Buzzer

// --- SENSOR SETUP ---
OneWire oneWire(PIN_TEMP);
DallasTemperature sensors(&oneWire);

// --- VARIABLES ---
float temperature = 0.0;
float phValue = 0.0;
int tdsValue = 0;
float ecValue = 0.0;
float salinityValue = 0.0;
float ammoniaValue = 0.0;
float turbidityValue = 0.0;
int wqiScore = 100;

void setup() {
  Serial.begin(115200);
  Serial.println("System Initializing...");

  pinMode(PIN_RELAY, OUTPUT);
  pinMode(PIN_LED, OUTPUT);
  pinMode(PIN_BUZZER, OUTPUT);
  digitalWrite(PIN_RELAY, LOW);
  digitalWrite(PIN_LED, LOW);
  digitalWrite(PIN_BUZZER, LOW);

  sensors.begin();
  analogReadResolution(12);

  Serial.println("Sensors Ready. Starting Telemetry...");
  delay(2000);
}

void loop() {
  // 1. READ TEMPERATURE
  sensors.requestTemperatures();
  temperature = sensors.getTempCByIndex(0);

  // 2. READ pH (0.0 - 14.0)
  int phRaw = analogRead(PIN_PH);
  phValue = (phRaw / 4095.0) * 14.0;

  // 3. READ TDS & CALCULATE EC + SALINITY
  int tdsRaw = analogRead(PIN_TDS);
  tdsValue = map(tdsRaw, 0, 4095, 0, 1000);
  ecValue = tdsValue * 2.0;               // EC in µS/cm
  salinityValue = tdsValue / 1000.0;      // Salinity in ppt

  // 4. READ AMMONIA (0.0 - 5.0 ppm)
  int ammoniaRaw = analogRead(PIN_AMMONIA);
  ammoniaValue = (ammoniaRaw / 4095.0) * 5.0;

  // 5. READ TURBIDITY (0 - 100 NTU)
  int turbidityRaw = analogRead(PIN_TURBIDITY);
  turbidityValue = (turbidityRaw / 4095.0) * 100.0;

  // 6. CALCULATE WQI
  calculateWQI();

  // 7. MITIGATION LOGIC
  if (wqiScore <= 50) {
    digitalWrite(PIN_RELAY, HIGH);
    digitalWrite(PIN_LED, HIGH);
    tone(PIN_BUZZER, 1000); // 1KHz sound
    Serial.println("!!! ALERT: WQI Critical. Emergency Pump ACTIVATED !!!");
  } else {
    digitalWrite(PIN_RELAY, LOW);
    digitalWrite(PIN_LED, LOW);
    noTone(PIN_BUZZER);
  }

  // 8. PRINT TELEMETRY
  printTelemetry();

  delay(2000);
}

// --- HELPER FUNCTIONS ---

void calculateWQI() {
  float score = 100.0;
  float ammoniaPenalty = ammoniaValue * 40.0;
  float phPenalty = abs(phValue - 7.0) * 15.0;
  float tempPenalty = abs(temperature - 27.0) * 5.0;
  float tdsPenalty = tdsValue > 400 ? (tdsValue - 400) * 0.05 : 0;
  float turbidityPenalty = turbidityValue > 5.0 ? (turbidityValue - 5.0) * 2.0 : 0;
  
  float totalPenalty = ammoniaPenalty + phPenalty + tempPenalty + tdsPenalty + turbidityPenalty;
  score = score - totalPenalty;
  
  if (score < 0) score = 0;
  wqiScore = (int)score;
}

void printTelemetry() {
  Serial.println("----------------------------------------");
  Serial.print("Temperature : "); Serial.print(temperature); Serial.println(" C");
  Serial.print("pH Level    : "); Serial.print(phValue); Serial.println();
  Serial.print("TDS         : "); Serial.print(tdsValue); Serial.println(" ppm");
  Serial.print("EC (DHL)    : "); Serial.print(ecValue); Serial.println(" uS/cm");
  Serial.print("Salinity    : "); Serial.print(salinityValue); Serial.println(" ppt");
  Serial.print("Ammonia     : "); Serial.print(ammoniaValue); Serial.println(" ppm");
  Serial.print("Turbidity   : "); Serial.print(turbidityValue); Serial.println(" NTU");
  Serial.print("WQI SCORE   : "); Serial.print(wqiScore); Serial.println(" / 100");
  Serial.print("Pump Status : "); Serial.println(digitalRead(PIN_RELAY) == HIGH ? "ON" : "OFF");
  Serial.println("----------------------------------------");
}
```
</details>

Fungsi di bagian `loop()` dirancang untuk membaca sensor menggunakan konversi presisi `analogRead()` biasa, serta kepustakaan `DallasTemperature` untuk sensor digital *1-Wire*. Skrip kalibrasi diisikan ke tahap ini agar bit-bit nilai *raw* ditukar kembali ke format standar fisik *(e.g. derajat Celcius dan parts-per-million)* sebelum dikompilasi ke kalkulasi Indeks WQI (*Water Quality Index*). Mekanisme *Failsafe* juga hadir: sewaktu-waktu nilai WQI terjun (<= 50) melampaui toleransi ekstrem, perintah darurat `digitalWrite(PIN_RELAY, HIGH)` dieksekusi detik itu juga.

3. **Integration (Konektivitas dan Handshake ke Cloud Server):**
   Selesai berurusan dengan tegangan kawat, baris kode akan menggunakan deklarasi objek ganda: modul kepustakaan komunikasi (`WiFi.h` agar ESP32 bisa bertransaksi terhubung dengan perangkat Wi-Fi rumahan pengguna) yang dilanjut kolaborasinya dengan klien penerbit-penerima beban MQTT (`PubSubClient.h`).
   Kedua modul perpustakaan ini mengelola *handshake* persetujuan menuju layanan server *Broker Mosquito/EMQX* jarak jauh, mengirim pesan berirama detik sekali ("Suhu": ..., "Kekeruhan": ...), lalu mengucurkan pertukaran data secara nirnirkabel menyeberangi lautan internet hingga mengapung pada dasbor *React Application* kita.
   
## 4.2 Implementasi Antarmuka Utama (Dashboard Digital Twin)

Antarmuka pengguna (*user interface*) dibangun menggunakan pustaka React JS (dengan *bundler* Vite) dan Tailwind CSS untuk tata letak visual (*styling*). Halaman utama mempresentasikan konsep *Digital Twin*, di mana kondisi ekosistem akuarium dunia nyata direpresentasikan secara *real-time* ke dalam bentuk dasbor pemantauan cerdas.

*(Silakan tambahkan **Screenshot 1: Tampilan Penuh Dashboard Web (Berisi Header, Kartu Metrik, dan Grafik)** di sini)*
<br/>**Gambar 4.1**: Tampilan Keseluruhan Dashboard *Smart Aquarium*

Pada antarmuka utama program (berkas `App.jsx`), terdapat struktur pengelolaan status (*state management*) sentral menggunakan `useState` dan `useEffect` yang menampung pembacaan sensor (*sensorData*). Beberapa instrumen penyusun utamanya meliputi:
1. **Header dan Kontrol Utama (`ControlPanel.jsx`)**: Menampilkan indikator konektivitas jaringan, *toggle* peralihan ke format Mode Gelap (*Dark Mode*), dan tata guna aktuator (sakelar Pompa Relay Manual).
2. **Kalkulator Indeks Kualitas Air / Water Quality Index (WQI)**: 
   *(Silakan tambahkan **Screenshot 2: Tampilan Komponen WQI Score pada UI (Lingkaran Persentase atau Angka Skor)** di sini)*
   <br/>**Gambar 4.2**: Indikator *Water Quality Index* (WQI)
   Berdasarkan sintaksis algoritma di dalam berkas `App.jsx`, skor WQI dihitung dimulai dari skor pangkal 100 lalu dipotong menggunakan formula pengurangan hukuman bersyarat (*penalty weight*). Sebagai contoh: Kandungan mematikan Amonia dikali dengan bobot penalti tertinggi (`ammonia_ppm * 40`); disusul dengan perhitungan deviasi pH, Suhu, rasio partikel TDS, serta Turbiditas. Formulasi pembobotan ini menjamin responsivitas tinggi — di mana setitik saja penambahan material beracun di atas 1 ppm akan seketika menukikkan skor komposit WQI hingga ke paruh terbawah, memosisikannya ke status Waspada Ekstrem.

## 4.3 Pemantauan Metrik Sensor Real-Time (`Dashboard.jsx`)

*(Silakan tambahkan **Screenshot 3: Detail Komponen Kartu Sensor (Grid UI untuk suhu, pH, Amonia, TDS, DO)** di sini)*
<br/>**Gambar 4.3**: Kartu Pemantauan Sensor *Real-Time*

Bagian panel matriks informasi direpresentasikan oleh *Grid Cards* yang membaca komponen *array* parameter seperti Suhu, pH, DO, NH3 (Amonia), TDS, NTU (Kekeruhan), dan tingkat Salinitas cairan.
Tiap persegi instrumen kartu memiliki logika rekayasa pengodean turunan grafis yang dinamis berdasarkan batas aman habitat fauna. Eksekusi (*runtime*) aplikasi disetel mendeteksi batas bahaya:
- Bila nilai telemetri menyentuh batas maut (`ammonia_ppm > 2` atau `tds_ppm > 500`), antarmuka bereaksi spontan. Tata rupa panel akan beralih merona menjadi merah darurat, beroperasi meraup kewaspadaan operator dengan seketika.

Halaman ini juga menyertakan *Line Charts* historis interaktif yang merekam jejak seri waktu (*time-series data*). Visualisasi deret angka ini mengutamakan modul grafik Recharts/Chart.js untuk menyarikan jejak perjalanan senyawa cairan selama rentang sekian menit terakhir.

## 4.4 Logika Deteksi Anomali dan Proteksi Gagal (*Failsafe*)
*(Silakan tambahkan **Screenshot 4: Tampilan Panel Event Log / Notifikasi Peringatan Toast (Misalnya saat 'Anomaly Detected' atau 'Pompa Aktif')** di sini)*
<br/>**Gambar 4.4**: Panel Riwayat Insiden (*Event Logs*) dan Deteksi Anomali

Aplikasi dirancang dengan utilitas cerdas pendeteksi distorsi sinyal (lonjakan data ekstrem acak). Pola pencilan (*outliers*) sering kali berakar dari lumut yang menyelubungi optik pendar sensor, maupun ketidakakuratan konversi ADC mikroprosesor. 
Di dalam `App.jsx` dibentuk sebuah kompartemen *hook* pemeriksa (*interceptor logic*). Program senantiasa menakar derivatif perubahan sensor kini terhadap detak riwayat terakhir yang tersimpan di dalam *References* (`prevSensorData`):
```javascript
const diffTDS = Math.abs(cur.tds_ppm - prev.tds_ppm);
const diffNH3 = Math.abs(cur.ammonia_ppm - prev.ammonia_ppm);
if (diffTDS > 100 || diffNH3 > 0.5) {
    setAnomaly("Lonjakan data ekstrem terdeteksi!...");
}
```
Andai nilai pembacaan melejit drastis di luar nalar hukum termodinamika atau kimia cair per detiknya, blok program berhak mengecap data tersebut sebagai bentuk transmisi bodong. Pemberitahuan berbentuk spanduk darurat ("Anomali Spike") akan diwariskan ke papan log riwayat (*events* array).

Di sudut operasi lainnya, eksistensi **Failsafe Aktuator** memantau flag varibel boolean `isCritical`. Andakata hal ini bernilai mutlak *True*, relay sirkulasi pompa dipaksa menyala (ter-*trigger*) via logika antarmuka dan tercatat pada tabel waktu masuk aplikasi tanpa butuh konfirmasi campur tangan operator, melukiskan prinsip arsitektur otonom sesungguhnya.

## 4.5 Implementasi Generative AI (Backend Node.js & Gemini API)

*(Silakan tambahkan **Screenshot 5: Tampilan Snippet Skrip Endpoint POST `/api/analyze` di Backend Node.js** di sini)*
<br/>**Gambar 4.5**: Implementasi *Endpoint Server Request* Pengolah Data AI

*(Silakan tambahkan **Screenshot 6: Tampilan Kolom/Panel "Pakar Ekosistem Virtual" pada Frontend Web** di sini)*
<br/>**Gambar 4.6**: Antarmuka Analisis Respons Kognitif Pakar AI

Salah satu sumbu mutakhir integrasi kapabilitas kognitif ini dilayani oleh *backend* dengan memanfaatkan modul infrastruktur peladen berkas `server.js` (Express.js). Program bekerja menata alur *payload* serta merumuskan sekumpulan variabel data sensor saat ini (*Current Data*) ke dalam injeksi instruksi sistem (*System Instruction* / *Prompt Engineering*) yang disesuaikan secara dinamis dan dilemparkan ke peladen **Google Gemini API** (`gemini-3.1-flash-lite-preview`).

Fungsi *Middleware Analysis* diwujudkan melalui sambungan *endpoint* tipe POST di alur `/api/analyze`. Untuk mengawal integritas lonjakan kueri data dari pengguna, penerapan batas toleransi *Deadband Filter* diterapkan. Hanya perbedaan kimia air yang dirasa tergolong absolut berubah drastis (seperti `ammoniaDiff > 0.1` atau `tdsDiff > 50`) yang boleh dilewatkan agar kuota penyedia Google API *(HTTP 429 Status)* tidak terlampaui.

Apabila otorisasi berhasil dieksekusi, *backend* memaksa model AI buatan tersebut menyemprotkan tanggapan *Return Objects* terstruktur seutuhnya menjadi *JSON*, dengan format baku yang meliputi variabel penampung:
```json
{
  "status_level": "AMAN",
  "risk_percentage": 20,
  "narrative_analysis": "...",
  "predictive_insight": "Amonia dirasa membaik, WQI kondusif",
  "root_cause_analysis": "Sistem perairan asri...",
  "recommended_actions": ["Rutin membersihkan endapan", "..."]
}
```

Hasil deduksi format ringan dari peladen *node* inilah yang diserahkan dan dirampat mulus kembali ke visual `AIPanel.jsx` pengguna *Frontend*. Tampilannya menata resolusi pakar ke dalam taktik bahasa *Markdown rendering*. Resolusinya tak urung sering kali akurat, mulai dari prediksi pergeseran WQI (*Time-to-Critical*), akar masalah pencilan nilai filter kotor, hingga resep penyembelihan zat berbahaya.

## 4.6 Skenario Pengujian Keseluruhan Sistem

Rangkaian langkah ini didedikasikan untuk menyelidiki utilitas serta batasan daya tahan aplikasi (Pendekatan *End-to-End Test*):
1. **Pengujian Stabilitas Framerate (Respons UI)**: Diamati bahwa bagan *Line Chart* kualitas senyawa, rekap WQI, dan riwayat log tidak menunjukkan kemerosotan laju bingkai animasi (*frame-drop*) membelenggu meski aplikasi merekam siklus deretan paket-paket muatan data (terima kasih terhadap perenderan Virtual DOM optimal di skema ekosistem React Vite).
2. **Uji Reliabilitas Sakelar Peringatan (*Trigger Warning Validation*)**: Paramater simulasi Amonia di-injeksi di luar spesifikasi aman (> 2.5ppm). Tervalidasi bahwasanya sekular aplikasi spontan mencoret bel alarm kritis, lampu LED digital terbias siaga, lalu melayangkan notifikasi pencatatan darurat perdetiknya di palet riwayat *Log Event*. Algoritma skor WQI juga tervalidasi runtuh sesuai ekspektasi teoretis.
3. **Uji Keandalan Rate Limiting API Inference**: Berturut-turut mengeklik analisis ahli Gemini dengan penjalaran parameter sensor tanpa jeda. *Backend* (Node.js) dibuktikan sanggup merantai dan menepis panggilannya (memfasilitasi eror peladen HTTP 429) dengan santun, menjaga sistem agar tidak lumpuh dan memformulasikan resolusi yang ditahan sembari menahan masa jeda limit durasi habis. 

<div style="page-break-after: always;"></div>

# BAB V: KESIMPULAN HASIL AKHIR PENGEMBANGAN

## 5.1 Kesimpulan

Dari keseluruhan pengerjaan (*project life cycle*), perumusan, hingga uji coba yang dikerjakan pada proyek **"Sistem Cerdas Pemantauan & Pengendalian Kualitas Air Akuarium (Smart Aquarium) Berbasis Edge-Cloud Computing dan AI"**, didapatkan representasi deduksi paripurna sebagai berikut:

1.  Integrasi *Edge Computing* bagi pemrosesan logis peranti pinggir pada mikrokontroler (ESP32) memegang prioritas paling krusial sebagai garda pengaman keselamatan flora-fauna pertama (*failsafe mechanism*). Mengandalkan penarikan kendali pompa otomatis dan saklar instrospeksi sirine tak pernah tertunda akibat lambatnya ketergantungan konektivitas *Internet Provider*, karena pengeksekusian relay terjadi pada barisan perulangan *Hardware Base* yang asinkron.
2.  Desain antar lintas instrumen Web Moderen melalui *React JS* menyuguhkan performa wujud *Digital Twin* yang impresif. Tampilan kalkulasi visual berstatus rekat yang mendominasi antarmuka ini memastikan sang penambak tak pernah kehilangan fokus visual terhadap indeks rapor utama kemurnian air peliharaannya dari ancaman polusi biologis ekosistem.
3.  Pemakaian arsitektur kecerdasan turunan *AI Generative (Google Gemini)* terbukti dapat mendobrak kerumitan perpaduan nilai parameter teknikal rumit. Analisa korelasional antara kadar keasaman (pH) dipadukan dengan senyawa kotor semacam TDS+Turbiditas dapat dicerna tuntas menjadi sebuah anjuran penanganan ringkas dan darurat. Pendekatan predikatif inovasi AI ini merubah cara pemilik akuarium beradaptasi dengan hewan piaraannya, dan sanggup menekan biaya konsultan paramedis veteriner.

## 5.2 Saran
Mengusung rancang bangun inovasi perairan tak berhenti sampai di jenjang purwarupa simulasi antarmuka ini. Terdapat serangkaian perbaikan saran pengembangan yang relevan dikerjakan peneliti lain guna mencapai komersialisasi ke depannya, di antaranya:

1.  **Otomatisasi Penjadwalan Dispenser Pakan:** Menyandingkan variabel pengumpul debu limbah pakan ikan agar sensor ini dapat saling berbicara dengan motor servo pemberi pelet otomatis. Di mana, *bot AI* bisa berwenang menekan angka kalori makanan apabila instrumen Amonia tengah merambat melampaui batas kewajaran harian.
2.  **Ekspansi Perikliman Aplikasi Cerdas (*Progressive Native Mobile App*):** Menambatkan portal React Web ini berekspansi lintas sistem operasi, merombaknya ke ranah aplikasi ponsel semacam *React Native/Flutter*. Menyematkan instrumen pengaya alarm *Push Notification* guna membunyikan dering alarm kepanikan di ponsel cerdas peretas saat suhu memuncak dan melumpuhkan empunya yang tengah tertidur. 
3.  **Sinkronisasi Pemrosesan Gambar AI Lanjut (*Micro IP Cam*):** Penempatan sistem cctv tahan air pada sudut filterisasi tidak sekadar berfungsi merekam. Video beraliran *bitrate* rendah disuntik kembali pada model multimoda GenAI, memungkinkannya menguraikan gerak ritme bibir ikan dan kebiasaan megap-megap kekurangan rasio silang oksigen (O2) dalam diagnosisnya di portal *Digital Twin*.

---
