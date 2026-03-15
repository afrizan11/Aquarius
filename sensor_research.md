# Riset Tambahan Parameter Kualitas Air (Tugas IoT Semester 6)

Jika proyek ini ingin diekspansi untuk mencakup parameter air yang lebih kompleks (seperti standar pengujian IPAL / Instalasi Pengolahan Air Limbah), berikut adalah analisis sensor dan feasibilitasnya dalam konteks IoT:

| Parameter | Nama Lengkap | Ketersediaan Sensor IoT (Real-time) | Tipe Sensor / Modul yang Bisa Dipakai | Tantangan Implementasi IoT |
| :--- | :--- | :--- | :--- | :--- |
| **Kekeruhan** | Turbidity | **Tersedia** | DFRobot SEN0189 (Analog Turbidity Sensor) | Sangat mudah. Cara kerjanya menggunakan pembacaan bias cahaya inframerah di dalam air. |
| **DHL** | Daya Hantar Listrik (Electrical Conductivity / EC) | **Tersedia** | DFRobot DFR0300 (Analog EC Meter) | Sangat mudah. TDS yang kita pakai sekarang sebenarnya adalah turunan matematika dari EC (TDS = EC x 0.5). Jika pakai sensor ini, kita dapat EC dan TDS sekaligus. |
| **Salinitas** | Salinity (Kadar Garam) | **Tersedia** | Analog Salinity Sensor / Turunan dari EC Meter | Mudah. Salinitas juga dihitung berdasarkan rumus konversi dari Daya Hantar Listrik (EC) dikompensasi dengan Suhu air. |
| **Nitrat** | Nitrate (NO3) | **Sulit / Mahal** | Ion Selective Electrode (ISE) Nitrate Sensor | Sangat mahal (skala industri > $500). Sensor ISE rentan *drifting* dan butuh kalibrasi harian cairan buffer khusus. Kurang cocok untuk IoT skala mahasiswa. |
| **Fosfat** | Phosphate (PO4) | **Tidak Ada (Komersial/Murah)** | Colorimeter Digital Optik / Auto-Titrator | Tidak ada probe celup yang murah. Pengukuran fosfat biasanya butuh reagen kimia cair yang diteteskan, lalu diukur perubahan warnanya (Fotometri). |
| **BOD** | Biochemical Oxygen Demand | **Tidak Mungkin (Real-time)** | (Tidak ada probe langsung) | BOD didefinisikan sebagai jumlah oksigen yang dihabiskan bakteri selama **5 hari** (BOD5) di lab tertutup. Mustahil diukur *real-time* dengan probe celup tunggal di akuarium. Pendekatan IoT: Menggunakan *Soft-Sensor* (Machine Learning untuk menebak BOD dari nilai DO, Suhu, dan Kekeruhan). |
| **Fecal Coliform**| Bakteri E. Coli | **Tidak Mungkin (Real-time)** | Biosensor Fluoresensi (Lab-scale) | Sama seperti BOD. Harus ditumbuhkan di Cawan Petri selama 24-48 jam. Tidak ada sensor IoT murah yang dicelupkan langsung tahu jumlah bakteri. |

### Kesimpulan untuk Presentasi:
Jika dosen bertanya, *"Kenapa tidak menambahkan BOD atau Fosfat?"* 
Inilah momen Anda bersinar. Anda bisa menjawab: 
*"Dalam arsitektur IoT, kita terikat pada **Physical Constraints** dari sensor. BOD butuh waktu inkubasi 5 hari, dan Fosfat butuh reagen kimia cair. Sistem IoT kita didesain untuk **Real-time Edge Computing** (Respons < 1 detik) untuk mencegah ikan mati mendadak. Oleh karena itu, kami memprioritaskan indikator proksi yang bisa diukur secara elektrik real-time seperti Amonia, pH, Suhu, dan TDS/Kekeruhan."*
