# Laporan Progres Proyek IoT (Semester 6)

**Judul Proyek:** Sistem Cerdas Pemantauan & Pengendalian Kualitas Air Akuarium (Smart Aquarium) Berbasis Edge-Cloud Computing dan AI.
**Status Progres:** 50% (Identifikasi Masalah, Pemilihan Perangkat Keras, & Desain Simulasi Wokwi)

---

## 1. Identifikasi Masalah & Analisis Kebutuhan

### Latar Belakang Masalah
Dalam pemeliharaan ikan hias (seperti Ikan Koi atau *Aquascape*), parameter kualitas air sangat krusial. Perubahan drastis pada parameter air seringkali tidak kasat mata secara langsung. Penumpukan kotoran, sisa pakan, dan zat beracun dapat memicu lonjakan parameter berbahaya yang berujung pada kematian massal ekosistem akuarium jika terlambat ditangani.

### Tujuan Proyek
Membangun sebuah sistem IoT "Smart Aquarium" yang mampu melakukan pemantauan jarak jauh (Monitoring) secara *real-time*, sekaligus memiliki kemampuan mitigasi otomatis (Controlling) untuk menyalakan pompa filter darurat apabila parameter air mencapai level kritis.

### Spesifikasi & Fungsionalitas
*   **Parameter yang Diukur (Sensor):** Suhu Air (°C), Tingkat Keasaman (pH), Padatan Terlarut (TDS - ppm), Kekeruhan (Turbidity - NTU), Konduktivitas Elektrik (EC - µS/cm), Salinitas (ppt), dan Kadar Amonia (Amonia ppm).
*   **Aksi yang Dilakukan (Aktuator):** 
    *   Mengaktifkan *Relay* untuk menyalakan Pompa Air (sirkulasi/filtrasi darurat).
    *   Menyalakan LED Indikator Peringatan.
    *   Mengirimkan telemetri ke *Cloud* (Dashboard Web) via MQTT.
*   **Batasan (Constraint):**
    *   Sistem ditempatkan di dalam ruangan (*Indoor*) dengan akses Wi-Fi (protokol MQTT).
    *   Sistem memiliki komputasi lokal (*Edge Computing*) untuk pembacaan sensor dan kendali aktuator dasar jika terjadi kendala jaringan (*Network Failsafe*).

---

## 2. Pemilihan Perangkat Keras (Hardware)

Berdasarkan analisis batasan bahwa proyek ini memerlukan konektivitas Wi-Fi untuk pengiriman data serta kemampuan pemrosesan lokal yang cukup tangguh, berikut adalah spesifikasi perangkat keras yang dipilih:

### A. Mikrokontroler (Otak Sistem)
*   **Pilihan:** **ESP32 DevKit V1**
*   **Alasan Pemilihan:** ESP32 dipilih karena memiliki modul Wi-Fi internal dan prosesor *dual-core* 32-bit yang sangat mumpuni untuk komputasi pembacaan *multiple sensor* (Analog & I2C/1-Wire) secara konkuren, serta mengeksekusi logika *Water Quality Index* (WQI) secara lokal di *Edge*.

### B. Daftar Sensor (Input)
1.  **Sensor Suhu Air (DS18B20 Waterproof):** Menggunakan protokol komunikasi digital 1-Wire, sangat stabil di dalam air.
2.  **Sensor pH (DFRobot SEN0161 Analog pH Meter):** Menghasilkan tegangan analog murni untuk memantau tingkat keasaman (0-14).
3.  **Sensor TDS/EC/Salinitas (DFRobot SEN0244 Analog TDS):** Digunakan untuk mendeteksi konduktivitas listrik dalam air, yang secara matematis dikonversi menjadi nilai Padatan Terlarut (TDS), Konduktivitas Elektrik (EC), dan Salinitas.
4.  **Sensor Kekeruhan (DFRobot Turbidity Sensor):** Mendeteksi tingkat kekeruhan air (NTU) akibat partikel tersuspensi atau sisa kotoran fisik.
5.  **Sensor Amonia (Sensor Gas MQ-135 / ZE03-NH3 Modifikasi):** Membaca gas amonia beracun yang menguap dari permukaan air.

### C. Aktuator (Output)
1.  **Modul Relay 5V (2-Channel):** Digunakan sebagai saklar elektrik untuk mengontrol pompa berarus besar (12V/220V).
2.  **Pompa Air Mini Submersible 12V:** Eksekutor fisik untuk sirkulasi atau pengurasan darurat saat diaktifkan oleh ESP32.
3.  **LED Merah (5mm):** Indikator visual peringatan lokal (*Edge Alert*).

---

## 3. Progress Pembuatan Prototipe (Simulasi & Wiring Wokwi)

Mengingat implementasi tugas akhir ini tidak difokuskan pada perakitan fisik nyata untuk presentasi *mid-term*, progres pengembangan awal difokuskan pada perancangan arsitektur *hardware* secara virtual menggunakan simulasi.

### Pencapaian Saat Ini (Progres 50%):
1.  **Desain Skematik & Wiring Virtual (Wokwi):**
    Kami telah menyelesaikan pemetaan pin kelistrikan (Wiring) untuk menghubungkan ESP32 dengan seluruh ekosistem sensor (termasuk penambahan sensor baru seperti Turbidity) dan aktuator di atas *breadboard* virtual.
    *   *Pin Mapping Utama (ESP32):*
        *   TDS Sensor $\rightarrow$ Pin 35
        *   Turbidity Sensor $\rightarrow$ Pin 33
        *   pH Sensor $\rightarrow$ Pin 34
        *   Amonia $\rightarrow$ Pin 32
        *   Suhu (DS18B20) $\rightarrow$ Pin 4
        *   Relay (Pompa) $\rightarrow$ Pin 2
        *   LED Indikator $\rightarrow$ Pin 5
2.  **Perancangan Logika Firmware (C++):**
    Kami telah memformulasikan *logic* dasar dalam bahasa C++ (Arduino IDE) untuk membaca pin analog/digital kelima sensor tersebut dan mentransformasikannya ke satuan baku (Celcius, PPM, NTU, pH).

**(Rencana Tindak Lanjut Pasca Mid-Term):** 
Setelah desain sirkuit di simulasi ini disetujui, kami akan melanjutkan ke fase integrasi *End-to-End*. Ini mencakup pengiriman data telemetri menggunakan protokol MQTT (PubSubClient), membangun *Backend* Server (Node.js), dan merancang antarmuka *Dashboard* Web interaktif untuk memonitor seluruh parameter secara *real-time*.
