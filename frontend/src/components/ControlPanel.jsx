import React from 'react';
import CustomSlider from './CustomSlider';
import { Activity, Zap } from 'lucide-react';

const ControlPanel = ({ sensorData, setSensorData, isAuto, setIsAuto, manualPump, setManualPump }) => {
  const handleChange = (key, value) => {
    setSensorData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleWaterTypeToggle = () => {
    setSensorData(prev => ({
      ...prev,
      water_type: prev.water_type === 'freshwater' ? 'saltwater' : 'freshwater'
    }));
  };

  return (
    <div className="glass-panel p-5 xl:p-6 flex-1 flex flex-col gap-5 w-full">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-water-200 dark:border-slate-700 pb-4">
        <div className="flex items-center justify-between xl:justify-start gap-4 w-full xl:w-auto">
          <h2 className="text-lg font-bold text-water-800 dark:text-water-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-water-500 shadow-soft"></span>
            Lingkungan
          </h2>
          <button
            onClick={() => setIsAuto(!isAuto)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all shadow-sm ${
              isAuto 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-700/50 animate-pulse' 
                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Activity size={12} />
            {isAuto ? 'Auto ON' : 'Auto OFF'}
          </button>
        </div>
        
        <div className="flex items-center gap-3 bg-white/50 dark:bg-slate-800/50 px-3 py-1.5 rounded-full border border-water-100 dark:border-slate-700 self-start xl:self-auto">
          <span className={`text-xs font-semibold ${sensorData.water_type === 'freshwater' ? 'text-water-600 dark:text-water-400' : 'text-water-400 dark:text-slate-500'}`}>
            Tawar
          </span>
          {/* Toggle Switch */}
          <button 
            onClick={handleWaterTypeToggle}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-water-500 focus:ring-offset-1 ${
              sensorData.water_type === 'saltwater' ? 'bg-water-600 dark:bg-water-500' : 'bg-water-300 dark:bg-slate-600'
            }`}
          >
            <span className="sr-only">Toggle Jenis Air</span>
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition shadow-sm ${
                sensorData.water_type === 'saltwater' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-xs font-semibold ${sensorData.water_type === 'saltwater' ? 'text-water-600 dark:text-water-400' : 'text-water-400 dark:text-slate-500'}`}>
            Laut
          </span>
        </div>
      </div>

      {/* Manual Override RPC */}
      <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase mb-3 flex items-center gap-1.5">
          <Zap size={14} className={manualPump ? "text-purple-500" : ""} /> Kontrol Jarak Jauh (RPC)
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Paksa Pompa Filter Aktif</span>
          <button 
            onClick={() => setManualPump(!manualPump)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none shadow-sm ${
              manualPump ? 'bg-purple-500' : 'bg-slate-300 dark:bg-slate-600'
            }`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition shadow-sm ${manualPump ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
          Mengirim *payload* MQTT ke ESP32 untuk memaksa Relay menyala, mengabaikan pembacaan sensor lokal. Membantu menormalkan kualitas air.
        </p>
      </div>

      <div className="overflow-y-auto flex-1 pr-2 space-y-5 custom-scrollbar" style={{ scrollbarWidth: 'thin' }}>
        <CustomSlider
          label="Suhu"
          value={sensorData.temperature_celsius}
          min={20.0}
          max={40.0}
          step={0.1}
          unit="°C"
          onChange={(val) => handleChange('temperature_celsius', val)}
        />
        
        <CustomSlider
          label="pH Level"
          value={sensorData.ph_level}
          min={0.0}
          max={14.0}
          step={0.1}
          onChange={(val) => handleChange('ph_level', val)}
        />
        
        <CustomSlider
          label="DO (Oksigen Terlarut)"
          value={sensorData.dissolved_oxygen_mgL}
          min={0.0}
          max={10.0}
          step={0.1}
          unit=" mg/L"
          onChange={(val) => handleChange('dissolved_oxygen_mgL', val)}
        />
        
        <CustomSlider
          label="Amonia (NH3)"
          value={sensorData.ammonia_ppm}
          min={0.0}
          max={5.0}
          step={0.01}
          unit=" ppm"
          onChange={(val) => handleChange('ammonia_ppm', val)}
        />
        
        <CustomSlider
          label="TDS"
          value={sensorData.tds_ppm}
          min={0}
          max={1000}
          step={1}
          unit=" ppm"
          onChange={(val) => handleChange('tds_ppm', val)}
        />
        
        <CustomSlider
          label="Kekeruhan (Turbidity)"
          value={sensorData.turbidity_ntu}
          min={0.0}
          max={100.0}
          step={0.1}
          unit=" NTU"
          onChange={(val) => handleChange('turbidity_ntu', val)}
        />
        
        {sensorData.water_type === 'saltwater' && (
          <CustomSlider
            label="Salinitas"
            value={sensorData.salinity_ppt}
            min={25.0}
            max={40.0}
            step={0.1}
            unit=" ppt"
            onChange={(val) => handleChange('salinity_ppt', val)}
          />
        )}
      </div>
    </div>
  );
};

export default ControlPanel;