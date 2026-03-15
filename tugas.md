1. Identifikasi Masalah & Analisis Kebutuhan
Tahap ini menentukan "apa" yang ingin Anda buat dan "siapa" penggunanya.
· Tujuan: Menentukan fungsi utama (Misal: otomatisasi penyiraman tanaman).
· Spesifikasi: Menentukan parameter apa yang diukur (suhu tanah) dan aksi apa yang
dilakukan (menyalakan pompa).
Constraint (Batasan): Berapa anggaran biayanya? Di mana lokasinya (ada Wi-Fi atau
tidak)?

2. Pemilihan Perangkat Keras (Hardware)
Memilih komponen yang sesuai dengan batasan di tahap pertama.
· Sensor: Pilih sensor yang akurasinya sesuai (contoh: Capacitive Soil Moisture).
· Aktuator: Pilih penggerak yang tepat (contoh: Pompa air mini dan Modul Relay).
· Mikrokontroler: Pilih otak dengan konektivitas yang pas.
- Ada Wi-Fi? Pakai ESP32.
- Hanya Bluetooth? Pakai nRF52.
- Jauh di tengah hutan? Pakai LoRaWAN.

3. Pembuatan Prototipe (Wiring & Coding)
Tahap pengerjaan teknis dimulai.
· Hardware Assembly: Merangkai komponen di atas breadboard atau PCB.
· Firmware Coding: Menulis program untuk mikrokontroler (biasanya pakai
C++/Arduino atau MicroPython)
· Integration: Menghubungkan program dengan jaringan Wi-Fi dan melakukan
handshake dengan server Cloud.
