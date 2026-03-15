import React, { useState } from "react";
import {
  X,
  Activity,
  Droplets,
  Thermometer,
  Box,
  Cpu,
  Code2,
  Cable,
  FileText,
  CheckCircle2,
  Cloud,
  Zap,
  Lightbulb,
  Network,
  LayoutDashboard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const HardwareSimulation = ({ sensorData, onClose }) => {
  const [activeTab, setActiveTab] = useState("topologi");

  const tabs = [
    { id: "topologi", label: "0. Topologi", icon: <Network size={16} /> },
    { id: "analisis", label: "1. Analisis", icon: <FileText size={16} /> },
    { id: "hardware", label: "2. Hardware", icon: <Cpu size={16} /> },
    { id: "wiring", label: "3. Wiring (Prototipe)", icon: <Cable size={16} /> },
    { id: "coding", label: "4. Firmware", icon: <Code2 size={16} /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm transition-opacity">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-water-100 dark:border-slate-700 w-full max-w-5xl overflow-hidden flex flex-col h-[90vh] md:h-[85vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-water-100 dark:border-slate-800 flex justify-between items-center bg-water-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-water-100 dark:bg-slate-800 rounded-lg text-water-600 dark:text-water-400">
              <Cpu size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-water-900 dark:text-white">
                Simulasi Tugas IoT
              </h2>
              <p className="text-sm text-water-600 dark:text-slate-400">
                Dokumentasi & Prototipe Sistem
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-water-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500 dark:text-slate-400"
          >
            <X size={24} />
          </button>
        </div>

        {/* Custom Tabs */}
        <div className="flex px-6 pt-4 gap-2 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-800 text-water-600 dark:text-water-400 border-t border-l border-r border-slate-200 dark:border-slate-700"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-white dark:bg-slate-800 relative">
          <AnimatePresence mode="wait">
            {/* TAB 0: Topologi */}
            {activeTab === "topologi" && (
              <motion.div
                key="topologi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center h-full max-w-5xl mx-auto py-4"
              >
                <div className="text-center mb-10">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">
                    Arsitektur Topologi IoT
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-2xl mx-auto">
                    Alur aliran data secara real-time dari Edge Node (Sensor &
                    ESP32) ke Cloud Backend menggunakan protokol MQTT yang
                    ringan, hingga divisualisasikan pada React Dashboard.
                  </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 w-full">
                  {/* Node 1: Sensor */}
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-slate-800 border-2 border-emerald-500 rounded-2xl shadow-lg w-36 text-center z-10">
                    <Activity className="text-emerald-500 mb-2" size={32} />
                    <span className="font-bold text-slate-800 dark:text-white text-sm">
                      Sensor Node
                    </span>
                    <span className="text-xs text-slate-500 mt-1">
                      pH, TDS, Suhu
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center justify-center rotate-90 md:rotate-0 -my-2 md:my-0">
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-8 md:w-12 h-1 bg-slate-400 dark:bg-slate-600 relative"
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-t-[6px] border-t-transparent border-l-[8px] border-l-slate-400 dark:border-l-slate-600 border-b-[6px] border-b-transparent"></div>
                    </motion.div>
                  </div>

                  {/* Node 2: ESP32 */}
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-slate-800 border-2 border-purple-500 rounded-2xl shadow-lg w-36 text-center relative z-10">
                    <div className="absolute -top-3 -right-3 bg-purple-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">
                      Edge Processing
                    </div>
                    <Cpu className="text-purple-500 mb-2" size={32} />
                    <span className="font-bold text-slate-800 dark:text-white text-sm">
                      ESP32
                    </span>
                    <span className="text-xs text-slate-500 mt-1">
                      Lokal Aktuator
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="flex flex-col items-center justify-center rotate-90 md:rotate-0 -my-2 md:my-0 relative">
                    <span className="absolute -mt-6 md:-mt-8 text-[10px] font-bold text-blue-500 hidden md:block">
                      Wi-Fi / MQTT
                    </span>
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-8 md:w-16 h-1 bg-blue-400 dark:bg-blue-600 relative"
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-t-[6px] border-t-transparent border-l-[8px] border-l-blue-400 dark:border-l-blue-600 border-b-[6px] border-b-transparent"></div>
                    </motion.div>
                  </div>

                  {/* Node 3: MQTT */}
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-slate-800 border-2 border-blue-500 rounded-2xl shadow-lg w-36 text-center z-10">
                    <Cloud className="text-blue-500 mb-2" size={32} />
                    <span className="font-bold text-slate-800 dark:text-white text-sm">
                      MQTT Broker
                    </span>
                    <span className="text-xs text-slate-500 mt-1">
                      Pub/Sub Message
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center justify-center rotate-90 md:rotate-0 -my-2 md:my-0">
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-8 md:w-12 h-1 bg-slate-400 dark:bg-slate-600 relative"
                    >
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 border-t-[6px] border-t-transparent border-l-[8px] border-l-slate-400 dark:border-l-slate-600 border-b-[6px] border-b-transparent"></div>
                    </motion.div>
                  </div>

                  <div className="flex flex-col gap-4 z-10 w-36">
                    {/* Node 4: Backend */}
                    <div className="flex flex-col items-center p-3 bg-white dark:bg-slate-800 border-2 border-orange-500 rounded-2xl shadow-lg text-center">
                      <Zap className="text-orange-500 mb-1" size={24} />
                      <span className="font-bold text-slate-800 dark:text-white text-xs">
                        Cloud Backend
                      </span>
                      <span className="text-[10px] text-slate-500 mt-1">
                        Node.js + DB
                      </span>
                    </div>

                    {/* Node 5: Dashboard */}
                    <div className="flex flex-col items-center p-3 bg-white dark:bg-slate-800 border-2 border-teal-500 rounded-2xl shadow-lg text-center">
                      <LayoutDashboard
                        className="text-teal-500 mb-1"
                        size={24}
                      />
                      <span className="font-bold text-slate-800 dark:text-white text-xs">
                        React Dashboard
                      </span>
                      <span className="text-[10px] text-slate-500 mt-1">
                        Web Client
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 1: Analisis Kebutuhan */}
            {activeTab === "analisis" && (
              <motion.div
                key="analisis"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl space-y-6"
              >
                <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                  <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2 mb-3">
                    <CheckCircle2 size={20} /> Identifikasi Masalah & Analisis
                    Kebutuhan
                  </h3>
                  <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm">
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm">
                      <strong className="text-slate-900 dark:text-white block mb-1">
                        Tujuan:
                      </strong>
                      Membangun sistem pemantauan kualitas air akuarium pintar
                      (AquaSim) secara real-time yang dilengkapi dengan AI untuk
                      memprediksi risiko dan melakukan aksi preventif otomatis.
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm">
                      <strong className="text-slate-900 dark:text-white block mb-1">
                        Spesifikasi (Sensor & Aktuator):
                      </strong>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          <strong>Parameter Utama:</strong> Suhu, pH, TDS,
                          Kekeruhan (Turbidity), dan Amonia (NH3).
                        </li>
                        <li>
                          <strong>Parameter Sekunder (Kalkulasi):</strong>{" "}
                          Salinitas dan Electrical Conductivity (EC) diestimasi
                          melalui rasio TDS. Oksigen Terlarut (DO) diestimasi
                          melalui korelasi suhu dan salinitas.
                        </li>
                        <li>
                          <strong>Aktuator:</strong> Pompa air (Relay) untuk
                          sirkulasi / pembersihan otomatis ketika kondisi
                          kritis, dan lampu LED sebagai indikator peringatan
                          visual.
                        </li>
                        <li>
                          <strong>Edge Processing:</strong> ESP32 menghitung WQI
                          secara lokal untuk mengambil keputusan aktuator tanpa
                          harus menunggu respons cloud (Latensi kurang dari
                          100ms).
                        </li>
                      </ul>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm">
                      <strong className="text-slate-900 dark:text-white block mb-1">
                        Constraint (Batasan):
                      </strong>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          Biaya prototype harus ekonomis (menggunakan
                          mikrokontroler ESP32).
                        </li>
                        <li>
                          Lokasi penempatan ada di dalam ruangan dengan akses{" "}
                          <strong>Wi-Fi</strong> stabil.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: Hardware */}
            {activeTab === "hardware" && (
              <motion.div
                key="hardware"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-4xl"
              >
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                  Pemilihan Perangkat Keras (Spesifik)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* MCU */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                        <Cpu size={24} />
                      </div>
                      <h4 className="font-bold text-slate-800 dark:text-white">
                        Mikrokontroler
                      </h4>
                    </div>
                    <div className="bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-900/50 p-3 rounded-xl flex items-center gap-4">
                      <div className="w-12 h-16 bg-slate-900 rounded flex items-center justify-center border-2 border-slate-700">
                        <span className="text-[8px] text-slate-400 rotate-90 font-mono">
                          ESP32
                        </span>
                      </div>
                      <div>
                        <strong className="text-purple-700 dark:text-purple-400">
                          ESP32 DevKit V1
                        </strong>
                        <p className="text-xs text-slate-500 mt-1">
                          Dilengkapi Wi-Fi 2.4GHz, 12-bit ADC, dan I2C. Sempurna
                          untuk komunikasi API.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actuators */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                        <Zap size={24} />
                      </div>
                      <h4 className="font-bold text-slate-800 dark:text-white">
                        Aktuator
                      </h4>
                    </div>
                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                      <li className="flex gap-2 items-center">
                        <strong className="text-slate-800 dark:text-slate-200">
                          Relay 5V (SRD-05VDC):
                        </strong>{" "}
                        Menyalakan Pompa Air 12V.
                      </li>
                      <li className="flex gap-2 items-center">
                        <strong className="text-slate-800 dark:text-slate-200">
                          LED Merah (5mm):
                        </strong>{" "}
                        Indikator Peringatan Kritis.
                      </li>
                      <li className="flex gap-2 items-center">
                        <strong className="text-slate-800 dark:text-slate-200">
                          Buzzer Aktif 5V:
                        </strong>{" "}
                        Alarm Audio Peringatan Kritis.
                      </li>
                    </ul>
                  </div>

                  {/* Sensors */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 md:col-span-2">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                        <Activity size={24} />
                      </div>
                      <h4 className="font-bold text-slate-800 dark:text-white">
                        Daftar Sensor (Real-World Models)
                      </h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <SensorDetail
                        icon={<Thermometer size={16} />}
                        name="DS18B20 (Waterproof)"
                        func="Sensor Suhu Air. Membutuhkan Resistor Pull-up 4.7kΩ"
                        type="Digital (1-Wire)"
                      />
                      <SensorDetail
                        icon={<Droplets size={16} />}
                        name="DFRobot SEN0161"
                        func="Analog pH Sensor Meter Kit V2"
                        type="Analog (ADC)"
                      />
                      <SensorDetail
                        icon={<Activity size={16} />}
                        name="DFRobot SEN0244"
                        func="Analog TDS Sensor (Total Dissolved Solids)"
                        type="Analog (ADC)"
                      />
                      <SensorDetail
                        icon={<Box size={16} />}
                        name="DFRobot SEN0189"
                        func="Analog Turbidity Sensor (Kekeruhan)"
                        type="Analog (ADC)"
                      />
                      <SensorDetail
                        icon={<Box size={16} />}
                        name="DFRobot SEN0237 / MQ-135"
                        func="Ammonia Gas Module"
                        type="Digital / Analog"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: Wiring / Breadboard */}
            {activeTab === "wiring" && (
              <motion.div
                key="wiring"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col"
              >
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Skematik Wiring.</strong> Nilai tersinkronisasi
                    dengan slider. Jika Ammonia {">"} 1.0 atau TDS {">"} 500,
                    Relay & LED menyala.
                  </p>
                  <a
                    href="/diagram.json"
                    download
                    className="text-xs bg-slate-200 dark:bg-slate-700 px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 font-bold flex items-center gap-2"
                  >
                    <FileText size={14} /> Download diagram.json (Wokwi)
                  </a>
                </div>

                <div className="flex-1 bg-slate-100 dark:bg-[#0f172a] rounded-2xl border-2 border-slate-300 dark:border-slate-700 w-full overflow-x-auto overflow-y-hidden shadow-inner relative flex items-center justify-center hide-scrollbar">
                  {/* Container for SVG Wiring and HTML Elements - Fixed Size for Perfect Alignment */}
                  <div className="relative w-[900px] min-w-[900px] h-[550px] shrink-0 my-auto">
                    {/* Grid background */}
                    <div
                      className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]"
                      style={{
                        backgroundImage:
                          "radial-gradient(#000 2px, transparent 2px)",
                        backgroundSize: "30px 30px",
                      }}
                    ></div>
                    {/* SVG Wires (Behind components) */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 900 550"
                      style={{ zIndex: 1 }}
                    >
                      {/* Pull-up Resistor for DS18B20 */}
                      <path
                        d="M 180 80 L 180 100"
                        fill="none"
                        stroke="#d4a373"
                        strokeWidth="4"
                      />
                      <text
                        x="185"
                        y="93"
                        fill="#d4a373"
                        fontSize="10"
                        fontFamily="sans-serif"
                      >
                        4.7kΩ
                      </text>
                      {/* VCC Wires (Red) */}
                      <path
                        d="M 160 100 Q 250 100 386 208"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                      />{" "}
                      {/* DS18B20 VCC */}
                      <path
                        d="M 160 230 Q 250 230 386 208"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                      />{" "}
                      {/* pH VCC */}
                      <path
                        d="M 160 360 Q 250 360 386 208"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                      />{" "}
                      {/* TDS VCC */}
                      <path
                        d="M 160 490 Q 250 490 386 208"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                      />{" "}
                      {/* Turbidity VCC */}
                      <path
                        d="M 740 180 C 650 180, 600 250, 514 250"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2.5"
                      />{" "}
                      {/* Relay VCC -> VIN */}
                      {/* GND Wires (Black) */}
                      <path
                        d="M 160 120 Q 250 150 386 236"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* DS18B20 GND */}
                      <path
                        d="M 160 250 Q 250 250 386 236"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* pH GND */}
                      <path
                        d="M 160 380 Q 250 350 386 236"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* TDS GND */}
                      <path
                        d="M 160 510 Q 250 510 386 236"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* Turbidity GND */}
                      <path
                        d="M 740 200 C 650 200, 600 285, 514 285"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* Relay GND */}
                      <path
                        d="M 740 330 C 650 330, 600 320, 514 320"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2.5"
                      />{" "}
                      {/* LED GND */}
                      {/* Data Wires */}
                      {/* DS18B20 to D4 */}
                      <DataWire
                        path="M 160 80 C 250 80, 300 180, 386 180"
                        color="#3b82f6"
                        delay={0}
                      />
                      {/* pH to D34 */}
                      <DataWire
                        path="M 160 210 C 250 210, 300 264, 386 264"
                        color="#10b981"
                        delay={0.5}
                      />
                      {/* TDS to D35 */}
                      <DataWire
                        path="M 160 340 C 250 340, 300 292, 386 292"
                        color="#f59e0b"
                        delay={1}
                      />
                      {/* Turbidity to D33 */}
                      <DataWire
                        path="M 160 470 C 250 470, 300 320, 386 320"
                        color="#f97316"
                        delay={1.5}
                      />
                      {/* Relay IN to D18 */}
                      <DataWire
                        path="M 514 180 C 600 180, 650 160, 740 160"
                        color="#a855f7"
                        delay={0}
                      />
                      {/* LED A to D19 */}
                      <DataWire
                        path="M 514 215 C 600 215, 650 310, 740 310"
                        color="#eab308"
                        delay={0.5}
                      />
                      {/* Wi-Fi Connection to Cloud */}
                      <motion.path
                        d="M 450 170 Q 600 100 815 100"
                        fill="none"
                        stroke="#0ea5e9"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </svg>

                    {/* Left: Sensors */}
                    {/* DS18B20 */}
                    <div className="absolute top-[100px] left-[20px] -translate-y-1/2 bg-slate-800 p-2 rounded-lg border-2 border-blue-500 shadow-lg text-white w-[130px] z-10">
                      <div className="text-[10px] font-bold">
                        DS18B20 (Suhu)
                      </div>
                      <div className="text-xs font-mono text-blue-300 mt-1">
                        {sensorData.temperature_celsius}°C
                      </div>
                      <div
                        className="absolute -right-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "40px" }}
                      >
                        <Pin label="DQ" color="bg-blue-500" />
                        <Pin label="VCC" color="bg-red-500" />
                        <Pin label="GND" color="bg-slate-500" />
                      </div>
                    </div>

                    {/* SEN0161 pH */}
                    <div className="absolute top-[230px] left-[20px] -translate-y-1/2 bg-slate-800 p-2 rounded-lg border-2 border-emerald-500 shadow-lg text-white w-[130px] z-10">
                      <div className="text-[10px] font-bold">SEN0161 (pH)</div>
                      <div className="text-xs font-mono text-emerald-300 mt-1">
                        {sensorData.ph_level} pH
                      </div>
                      <div
                        className="absolute -right-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "40px" }}
                      >
                        <Pin label="SIG" color="bg-emerald-500" />
                        <Pin label="VCC" color="bg-red-500" />
                        <Pin label="GND" color="bg-slate-500" />
                      </div>
                    </div>

                    {/* DFRobot EC/TDS */}
                    <div className="absolute top-[360px] left-[20px] -translate-y-1/2 bg-slate-800 p-2 rounded-lg border-2 border-amber-500 shadow-lg text-white w-[130px] z-10">
                      <div className="text-[10px] font-bold">
                        DFR0300 (EC/TDS)
                      </div>
                      <div className="text-xs font-mono text-amber-300 mt-1">
                        {sensorData.tds_ppm} ppm
                      </div>
                      <div
                        className="absolute -right-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "40px" }}
                      >
                        <Pin label="SIG" color="bg-amber-500" />
                        <Pin label="VCC" color="bg-red-500" />
                        <Pin label="GND" color="bg-slate-500" />
                      </div>
                    </div>

                    {/* SEN0189 Turbidity */}
                    <div className="absolute top-[490px] left-[20px] -translate-y-1/2 bg-slate-800 p-2 rounded-lg border-2 border-orange-500 shadow-lg text-white w-[130px] z-10">
                      <div className="text-[10px] font-bold">
                        SEN0189 (Kekeruhan)
                      </div>
                      <div className="text-xs font-mono text-orange-300 mt-1">
                        {sensorData.turbidity_ntu} NTU
                      </div>
                      <div
                        className="absolute -right-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "40px" }}
                      >
                        <Pin label="SIG" color="bg-orange-500" />
                        <Pin label="VCC" color="bg-red-500" />
                        <Pin label="GND" color="bg-slate-500" />
                      </div>
                    </div>

                    {/* Center: ESP32 */}
                    <div className="absolute left-[450px] top-[250px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                      <div className="w-[100px] h-[160px] bg-[#1e1e1e] rounded-md flex flex-col items-center py-2 border-2 border-[#111] shadow-2xl relative">
                        <div className="w-16 h-8 bg-slate-700 border border-slate-600 rounded flex items-center justify-center relative mb-2">
                          <span className="text-[8px] text-slate-300 font-mono">
                            ESP32
                          </span>
                        </div>

                        {/* Status LEDs on board */}
                        <div className="absolute bottom-2 left-4 w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_5px_red]"></div>
                        <div className="absolute bottom-2 right-4 w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_5px_blue] animate-pulse"></div>

                        {/* Left Pins */}
                        <div
                          className="absolute -left-[14px] top-[10px] bottom-[10px] flex flex-col justify-between"
                          style={{ height: "140px" }}
                        >
                          <EspPin label="D4" />
                          <EspPin label="VIN" isRed />
                          <EspPin label="GND" isBlack />
                          <EspPin label="D34" />
                          <EspPin label="D35" />
                          <EspPin label="D33" />
                        </div>

                        {/* Right Pins */}
                        <div
                          className="absolute -right-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                          style={{ height: "140px" }}
                        >
                          <EspPin label="D18" right />
                          <EspPin label="D19" right />
                          <EspPin label="VIN" isRed right />
                          <EspPin label="GND" isBlack right />
                          <EspPin label="GND" isBlack right />
                        </div>
                      </div>
                      <div className="absolute -bottom-8 bg-white dark:bg-slate-800 px-3 py-1 rounded-full text-[10px] font-bold shadow border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        ESP32 DevKit
                      </div>
                    </div>

                    {/* Right: Actuators & Cloud */}
                    {/* Cloud API */}
                    <div className="absolute top-[60px] right-[20px] -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-2xl border border-blue-200 shadow-lg text-center w-[130px] z-10">
                      <Cloud size={24} className="mx-auto text-blue-500 mb-1" />
                      <div className="text-[10px] font-bold text-slate-700 dark:text-slate-200">
                        API Server
                      </div>
                    </div>

                    {/* Relay Module */}
                    <div
                      className={`absolute top-[180px] right-[20px] -translate-y-1/2 p-2 rounded-lg border-2 shadow-lg text-white w-[130px] transition-colors z-10 ${sensorData.tds_ppm > 500 || sensorData.ammonia_ppm > 1.0 ? "bg-purple-900 border-purple-400" : "bg-slate-800 border-slate-600"}`}
                    >
                      <div className="text-[10px] font-bold">
                        Relay 5V (Pompa)
                      </div>
                      <div className="text-[10px] mt-1 flex items-center gap-1">
                        Status:{" "}
                        {sensorData.tds_ppm > 500 ||
                        sensorData.ammonia_ppm > 1.0 ? (
                          <span className="text-green-400 font-bold">
                            ON (Pump Active)
                          </span>
                        ) : (
                          <span className="text-slate-400">OFF</span>
                        )}
                      </div>
                      <div
                        className="absolute -left-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "40px" }}
                      >
                        <Pin label="IN" color="bg-purple-500" left />
                        <Pin label="VCC" color="bg-red-500" left />
                        <Pin label="GND" color="bg-slate-500" left />
                      </div>
                    </div>

                    {/* LED Peringatan */}
                    <div className="absolute top-[320px] right-[20px] -translate-y-1/2 bg-slate-800 p-2 rounded-lg border-2 border-slate-600 shadow-lg text-white w-[130px] flex items-center justify-between z-10">
                      <div>
                        <div className="text-[10px] font-bold">
                          LED Peringatan
                        </div>
                        <div className="text-[8px] text-slate-400 mt-1">
                          Resistor 220Ω
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full transition-all ${sensorData.tds_ppm > 500 || sensorData.ammonia_ppm > 1.0 ? "bg-red-500 shadow-[0_0_15px_red]" : "bg-red-950 border border-red-900"}`}
                      ></div>
                      <div
                        className="absolute -left-[14px] top-1/2 -translate-y-1/2 flex flex-col justify-between"
                        style={{ height: "20px" }}
                      >
                        <Pin label="A" color="bg-yellow-500" left />
                        <Pin label="C" color="bg-slate-500" left />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: Coding */}
            {activeTab === "coding" && (
              <motion.div
                key="coding"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-full flex flex-col"
              >
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  <strong>Firmware C++ (Arduino) ESP32:</strong> Membaca sensor
                  fisik (DS18B20, SEN0161, SEN0244), merakit JSON, mengirim data
                  via MQTT, dan mengontrol aktuator secara independen (Edge
                  Computing) sebagai failsafe saat offline.
                </p>
                <div className="flex-1 bg-[#1e1e1e] rounded-xl overflow-hidden border border-slate-700 shadow-inner flex flex-col">
                  <div className="bg-[#2d2d2d] px-4 py-2 border-b border-slate-700 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-slate-400 text-xs ml-2 font-mono">
                      firmware_aquasim_mqtt.ino
                    </span>
                  </div>
                  <div
                    className="p-4 overflow-y-auto text-sm font-mono text-slate-300 flex-1"
                    style={{ scrollbarWidth: "thin" }}
                  >
                    <pre>
                      <code>
                        <span className="text-pink-400">#include</span>{" "}
                        <span className="text-green-300">&lt;WiFi.h&gt;</span>
                        {"\n"}
                        <span className="text-pink-400">#include</span>{" "}
                        <span className="text-green-300">
                          &lt;PubSubClient.h&gt;
                        </span>
                        {"\n"}
                        <span className="text-pink-400">#include</span>{" "}
                        <span className="text-green-300">
                          &lt;ArduinoJson.h&gt;
                        </span>
                        {"\n"}
                        <span className="text-pink-400">#include</span>{" "}
                        <span className="text-green-300">
                          &lt;OneWire.h&gt;
                        </span>
                        {"\n"}
                        <span className="text-pink-400">#include</span>{" "}
                        <span className="text-green-300">
                          &lt;DallasTemperature.h&gt;
                        </span>
                        {"\n\n"}
                        <span className="text-slate-500">
                          // Konfigurasi Wi-Fi & MQTT Broker
                        </span>
                        {"\n"}
                        <span className="text-blue-400">const char*</span> ssid
                        = <span className="text-amber-300">"WIFI_KAMPUS"</span>;
                        {"\n"}
                        <span className="text-blue-400">const char*</span>{" "}
                        password ={" "}
                        <span className="text-amber-300">"12345678"</span>;
                        {"\n"}
                        <span className="text-blue-400">const char*</span>{" "}
                        mqtt_server ={" "}
                        <span className="text-amber-300">
                          "broker.hivemq.com"
                        </span>
                        ;{"\n"}
                        <span className="text-blue-400">const int</span>{" "}
                        mqtt_port ={" "}
                        <span className="text-purple-300">1883</span>;{"\n"}
                        <span className="text-blue-400">const char*</span>{" "}
                        mqtt_topic ={" "}
                        <span className="text-amber-300">
                          "aquasim/sensors"
                        </span>
                        ;{"\n\n"}
                        <span className="text-slate-500">
                          // Pin Mapping Sesuai Skematik (ESP32)
                        </span>
                        {"\n"}
                        <span className="text-blue-400">#define</span> PIN_TEMP
                        4{" "}
                        <span className="text-slate-500">
                          // DS18B20 Data Pin
                        </span>
                        {"\n"}
                        <span className="text-blue-400">#define</span> PIN_PH 34{" "}
                        <span className="text-slate-500">
                          // SEN0161 Analog Pin
                        </span>
                        {"\n"}
                        <span className="text-blue-400">#define</span> PIN_TDS
                        35{" "}
                        <span className="text-slate-500">
                          // SEN0244 Analog Pin
                        </span>
                        {"\n"}
                        <span className="text-blue-400">#define</span> PIN_RELAY
                        18{" "}
                        <span className="text-slate-500">
                          // Relay Aktuator Pompa
                        </span>
                        {"\n"}
                        <span className="text-blue-400">#define</span> PIN_LED
                        19{" "}
                        <span className="text-slate-500">
                          // LED Peringatan Merah
                        </span>
                        {"\n\n"}
                        <span className="text-slate-500">
                          // Inisiasi Objek
                        </span>
                        {"\n"}
                        WiFiClient espClient;{"\n"}
                        PubSubClient{" "}
                        <span className="text-yellow-200">client</span>
                        (espClient);{"\n"}
                        OneWire <span className="text-yellow-200">oneWire</span>
                        (PIN_TEMP);{"\n"}
                        DallasTemperature{" "}
                        <span className="text-yellow-200">sensors</span>
                        (&amp;oneWire);{"\n\n"}
                        <span className="text-slate-500">
                          // Failsafe & Offline Buffering: Fungsi Reconnect MQTT
                        </span>
                        {"\n"}
                        <span className="text-blue-400">void</span>{" "}
                        <span className="text-yellow-200">reconnect</span>(){" "}
                        {"{\n"}
                        {"  "}
                        <span className="text-pink-400">while</span> (!client.
                        <span className="text-yellow-200">connected</span>()){" "}
                        {"{\n"}
                        {"    "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">print</span>(
                        <span className="text-amber-300">
                          "Attempting MQTT connection..."
                        </span>
                        );{"\n"}
                        {"    "}
                        <span className="text-pink-400">if</span> (client.
                        <span className="text-yellow-200">connect</span>(
                        <span className="text-amber-300">"ESP32_AquaSim"</span>
                        )) {"{\n"}
                        {"      "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">println</span>(
                        <span className="text-amber-300">"connected"</span>);
                        {"\n"}
                        {"    }"} <span className="text-pink-400">else</span>{" "}
                        {"{\n"}
                        {"      "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">print</span>(
                        <span className="text-amber-300">"failed, rc="</span>);
                        {"\n"}
                        {"      "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">print</span>(client.
                        <span className="text-yellow-200">state</span>());{"\n"}
                        {"      "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">println</span>(
                        <span className="text-amber-300">
                          " try again in 5 seconds"
                        </span>
                        );{"\n"}
                        {"      "}
                        <span className="text-slate-500">
                          // Edge Computing memastikan relay tetap jalan walau
                          offline!
                        </span>
                        {"\n"}
                        {"      "}
                        <span className="text-yellow-200">delay</span>(5000);
                        {"\n"}
                        {"    }"}
                        {"\n"}
                        {"  }"}
                        {"\n}"}
                        {"\n\n"}
                        <span className="text-blue-400">void</span>{" "}
                        <span className="text-yellow-200">setup</span>() {"{\n"}
                        {"  "}
                        <span className="text-teal-300">Serial</span>.
                        <span className="text-yellow-200">begin</span>(115200);
                        {"\n"}
                        {"  "}sensors.
                        <span className="text-yellow-200">begin</span>();
                        {"\n\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // Inisialisasi Pin Output
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-yellow-200">pinMode</span>
                        (PIN_RELAY,{" "}
                        <span className="text-blue-400">OUTPUT</span>);{"\n"}
                        {"  "}
                        <span className="text-yellow-200">pinMode</span>
                        (PIN_LED, <span className="text-blue-400">OUTPUT</span>
                        );{"\n"}
                        {"  "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_RELAY, <span className="text-blue-400">LOW</span>);{" "}
                        <span className="text-slate-500">
                          // Off secara default
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_LED, <span className="text-blue-400">LOW</span>);
                        {"\n\n"}
                        {"  "}
                        <span className="text-teal-300">WiFi</span>.
                        <span className="text-yellow-200">begin</span>(ssid,
                        password);{"\n"}
                        {"  "}
                        <span className="text-pink-400">while</span>(
                        <span className="text-teal-300">WiFi</span>.
                        <span className="text-yellow-200">status</span>() !=
                        WL_CONNECTED) {"{\n"}
                        {"    "}
                        <span className="text-yellow-200">delay</span>(500);
                        {"\n"}
                        {"  }"}
                        {"\n\n"}
                        {"  "}client.
                        <span className="text-yellow-200">setServer</span>
                        (mqtt_server, mqtt_port);{"\n"}
                        {"}"}
                        {"\n\n"}
                        <span className="text-blue-400">void</span>{" "}
                        <span className="text-yellow-200">loop</span>() {"{\n"}
                        {"  "}
                        <span className="text-pink-400">if</span> (!client.
                        <span className="text-yellow-200">connected</span>()){" "}
                        {"{\n"}
                        {"    "}
                        <span className="text-yellow-200">reconnect</span>();
                        {"\n"}
                        {"  }"}
                        {"\n"}
                        {"  "}client.
                        <span className="text-yellow-200">loop</span>();{"\n\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // 1. Baca Sensor Suhu (DS18B20)
                        </span>
                        {"\n"}
                        {"  "}sensors.
                        <span className="text-yellow-200">
                          requestTemperatures
                        </span>
                        ();{"\n"}
                        {"  "}
                        <span className="text-blue-400">float</span> temp =
                        sensors.
                        <span className="text-yellow-200">getTempCByIndex</span>
                        (0);{"\n\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // 2. Baca Sensor Analog (pH & TDS) - Rumus Konversi
                          Standar DFRobot
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-blue-400">int</span> analogPH ={" "}
                        <span className="text-yellow-200">analogRead</span>
                        (PIN_PH);{"\n"}
                        {"  "}
                        <span className="text-blue-400">float</span> voltagePH =
                        analogPH * (3.3 / 4095.0);{"\n"}
                        {"  "}
                        <span className="text-blue-400">float</span> ph = 3.5 *
                        voltagePH;{" "}
                        <span className="text-slate-500">
                          // Kalibrasi dasar
                        </span>
                        {"\n\n"}
                        {"  "}
                        <span className="text-blue-400">int</span> analogTDS ={" "}
                        <span className="text-yellow-200">analogRead</span>
                        (PIN_TDS);{"\n"}
                        {"  "}
                        <span className="text-blue-400">float</span> voltageTDS
                        = analogTDS * (3.3 / 4095.0);{"\n"}
                        {"  "}
                        <span className="text-blue-400">float</span> tds =
                        (133.42 * pow(voltageTDS, 3) - 255.86 * pow(voltageTDS,
                        2) + 857.39 * voltageTDS) * 0.5;{"\n\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // 3. Edge Computing Logic: Cerdas di level perangkat.
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // Meskipun koneksi WiFi/MQTT terputus, ESP32 tetap
                          dapat menyelamatkan
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // ikan dengan menyalakan pompa secara independen jika
                          parameter kritis.
                        </span>
                        {"\n"}
                        {"  "}
                        <span className="text-pink-400">if</span> (tds &gt; 500){" "}
                        {"{\n"}
                        {"    "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_RELAY, <span className="text-blue-400">HIGH</span>
                        );{" "}
                        <span className="text-slate-500">
                          // Pompa Sirkulasi Aktif
                        </span>
                        {"\n"}
                        {"    "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_LED, <span className="text-blue-400">HIGH</span>);{" "}
                        <span className="text-slate-500">// LED Nyala</span>
                        {"\n"}
                        {"  }"} <span className="text-pink-400">else</span>{" "}
                        {"{\n"}
                        {"    "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_RELAY, <span className="text-blue-400">LOW</span>);
                        {"\n"}
                        {"    "}
                        <span className="text-yellow-200">digitalWrite</span>
                        (PIN_LED, <span className="text-blue-400">LOW</span>);
                        {"\n"}
                        {"  }"}
                        {"\n\n"}
                        {"  "}
                        <span className="text-slate-500">
                          // 4. Rakit Payload JSON & Publish ke MQTT
                        </span>
                        {"\n"}
                        {"  "}StaticJsonDocument&lt;256&gt; doc;{"\n"}
                        {"  "}JsonObject sensor_data = doc.
                        <span className="text-yellow-200">
                          createNestedObject
                        </span>
                        (<span className="text-amber-300">"sensor_data"</span>);
                        {"\n"}
                        {"  "}sensor_data[
                        <span className="text-amber-300">
                          "temperature_celsius"
                        </span>
                        ] = temp;{"\n"}
                        {"  "}sensor_data[
                        <span className="text-amber-300">"ph_level"</span>] =
                        ph;{"\n"}
                        {"  "}sensor_data[
                        <span className="text-amber-300">"tds_ppm"</span>] =
                        tds;{"\n"}
                        {"  "}sensor_data[
                        <span className="text-amber-300">"relay_status"</span>]
                        = (tds &gt; 500) ?{" "}
                        <span className="text-blue-400">true</span> :{" "}
                        <span className="text-blue-400">false</span>;{"\n\n"}
                        {"  "}
                        <span className="text-teal-300">String</span> payload;
                        {"\n"}
                        {"  "}
                        <span className="text-yellow-200">serializeJson</span>
                        (doc, payload);{"\n"}
                        {"  "}client.
                        <span className="text-yellow-200">publish</span>
                        (mqtt_topic, payload.
                        <span className="text-yellow-200">c_str</span>());
                        {"\n\n"}
                        {"  "}
                        <span className="text-yellow-200">
                          delay
                        </span>(5000);{" "}
                        <span className="text-slate-500">
                          // Interval 5 detik
                        </span>
                        {"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// Helper Components
const SensorDetail = ({ icon, name, func, type }) => (
  <div className="flex gap-3 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
    <div className="mt-1 text-slate-400 dark:text-slate-500">{icon}</div>
    <div>
      <h5 className="font-bold text-sm text-slate-800 dark:text-white">
        {name}
      </h5>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight my-1">
        {func}
      </p>
      <span className="inline-block text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">
        {type}
      </span>
    </div>
  </div>
);

const EspPin = ({ label, isRed, isBlack, right }) => (
  <div className={`flex items-center ${right ? "flex-row-reverse" : ""}`}>
    <div
      className={`w-3 h-1.5 ${right ? "rounded-r-sm" : "rounded-l-sm"} border border-slate-600 ${isRed ? "bg-red-500" : isBlack ? "bg-slate-900" : "bg-yellow-500"}`}
    ></div>
    <span
      className={`text-[6px] text-slate-400 font-mono ${right ? "mr-1" : "ml-1"}`}
    >
      {label}
    </span>
  </div>
);

const Pin = ({ label, color, left }) => (
  <div className={`flex items-center gap-1 ${left ? "flex-row-reverse" : ""}`}>
    <span className="text-[8px] text-slate-400">{label}</span>
    <div
      className={`w-2 h-2 rounded-full ${color} border border-slate-900 shadow-sm`}
    ></div>
  </div>
);

const DataWire = ({ path, color, delay, reverse }) => (
  <g>
    {/* Base Wire */}
    <path d={path} fill="none" stroke={color} strokeWidth="2.5" opacity="0.4" />
    {/* Animated Packet */}
    <motion.circle
      r="4"
      fill={color}
      style={{ offsetPath: `path("${path}")` }}
      animate={{ offsetDistance: reverse ? ["100%", "0%"] : ["0%", "100%"] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
      }}
      className="drop-shadow-md"
    />
  </g>
);

export default HardwareSimulation;
