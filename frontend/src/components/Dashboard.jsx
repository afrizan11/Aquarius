import React from 'react';
import GaugeMeter from './GaugeMeter';
import TrendChart from './TrendChart';

const Dashboard = ({ sensorData, historyData }) => {
  // Status logic based on dummy thresholds
  const ammonia = sensorData.ammonia_ppm;
  let status = "Aman";
  let statusColor = "text-emerald-600 bg-emerald-100 border-emerald-200";
  let dotColor = "bg-emerald-500";
  let gaugeColor = "#10b981"; // emerald
  
  if (ammonia >= 0.2 && ammonia <= 1.0) {
    status = "Waspada";
    statusColor = "text-amber-600 bg-amber-100 border-amber-200";
    dotColor = "bg-amber-500";
    gaugeColor = "#f59e0b"; // amber
  } else if (ammonia > 1.0) {
    status = "Kritis";
    statusColor = "text-rose-600 bg-rose-100 border-rose-200";
    dotColor = "bg-rose-500";
    gaugeColor = "#ef4444"; // rose
  }

  return (
    <div className="glass-panel p-6 flex-1 relative overflow-hidden group flex flex-col min-h-0">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-water-300/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-nature-300/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-6 relative z-10 gap-4">
        <h2 className="text-lg font-bold text-water-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-water-500"></span>
          Live Dashboard
        </h2>
        
        <div className={`px-3 py-1 rounded-full border text-xs font-bold flex items-center gap-2 shadow-sm ${statusColor}`}>
          <span className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`}></span>
          Status: {status}
        </div>
      </div>
      
      {/* Gauges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10 mb-6">
        <GaugeMeter 
          value={sensorData.temperature_celsius} 
          min={20} max={35} 
          label="Temperature" 
          unit="°C" 
          color="#f59e0b"
        />
        <GaugeMeter 
          value={sensorData.ph_level} 
          min={4} max={10} 
          label="pH Level" 
          unit="pH" 
          color="#3b82f6"
        />
        <GaugeMeter 
          value={sensorData.ammonia_ppm} 
          min={0} max={2} 
          label="Ammonia" 
          unit="ppm" 
          color={gaugeColor}
        />
      </div>
      
      {/* Trend Chart */}
      <div className="flex-1 bg-white/60 p-4 rounded-2xl border border-white/50 shadow-sm relative z-10 flex flex-col min-h-[250px]">
        <h3 className="text-sm font-medium text-water-600 mb-4 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          Water Quality Trends
        </h3>
        <div className="flex-1 h-full w-full">
          <TrendChart data={historyData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
