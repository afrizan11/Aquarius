import React from 'react';
import CustomSlider from './CustomSlider';

const ControlPanel = ({ sensorData, setSensorData }) => {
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
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-water-200 pb-4">
        <h2 className="text-lg font-bold text-water-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-water-500 shadow-soft"></span>
          Environment
        </h2>
        
        <div className="flex items-center gap-3 bg-white/50 px-3 py-1.5 rounded-full border border-water-100">
          <span className={`text-xs font-semibold ${sensorData.water_type === 'freshwater' ? 'text-water-600' : 'text-water-400'}`}>
            Fresh
          </span>
          {/* Toggle Switch */}
          <button 
            onClick={handleWaterTypeToggle}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-water-500 focus:ring-offset-1 ${
              sensorData.water_type === 'saltwater' ? 'bg-water-600' : 'bg-water-300'
            }`}
          >
            <span className="sr-only">Toggle Water Type</span>
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition shadow-sm ${
                sensorData.water_type === 'saltwater' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-xs font-semibold ${sensorData.water_type === 'saltwater' ? 'text-water-600' : 'text-water-400'}`}>
            Salt
          </span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 pr-2 space-y-5" style={{ scrollbarWidth: 'thin' }}>
        <CustomSlider
          label="Temperature"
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
          label="Dissolved Oxygen"
          value={sensorData.dissolved_oxygen_mgL}
          min={0.0}
          max={10.0}
          step={0.1}
          unit=" mg/L"
          onChange={(val) => handleChange('dissolved_oxygen_mgL', val)}
        />
        
        <CustomSlider
          label="Ammonia (NH3)"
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
        
        {sensorData.water_type === 'saltwater' && (
          <CustomSlider
            label="Salinity"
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
