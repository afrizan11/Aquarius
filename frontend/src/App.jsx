import React, { useState, useEffect } from 'react';
import ControlPanel from './components/ControlPanel';
import Dashboard from './components/Dashboard';
import AIPanel from './components/AIPanel';

function App() {
  const [sensorData, setSensorData] = useState({
    water_type: 'freshwater',
    temperature_celsius: 28.0,
    ph_level: 7.0,
    dissolved_oxygen_mgL: 6.0,
    ammonia_ppm: 0.0,
    tds_ppm: 250,
    salinity_ppt: 30
  });

  const [historyData, setHistoryData] = useState([]);

  // Generate rolling history data
  useEffect(() => {
    const interval = setInterval(() => {
      setHistoryData(prev => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        // Add some tiny noise to make the chart look alive even if controls aren't moving
        const noiseAmmonia = (Math.random() - 0.5) * 0.05;
        const noiseTds = (Math.random() - 0.5) * 5;

        const newPoint = {
          time: timeStr,
          ammonia: Math.max(0, sensorData.ammonia_ppm + noiseAmmonia),
          tds: Math.max(0, sensorData.tds_ppm + noiseTds)
        };

        const nextHistory = [...prev, newPoint];
        // Keep last 30 points (approx 1 minute if every 2s)
        if (nextHistory.length > 30) {
          nextHistory.shift();
        }
        return nextHistory;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [sensorData.ammonia_ppm, sensorData.tds_ppm]);

  return (
    <div className="min-h-screen bg-water-50 p-4 md:p-6 lg:p-8 flex flex-col">
      {/* Header */}
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-water-400 to-water-600 flex items-center justify-center shadow-soft text-white font-bold text-xl">
            ≈
          </div>
          <h1 className="text-2xl font-display font-bold text-water-900">AquaSim</h1>
        </div>
        <div className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm text-sm font-medium text-water-700 border border-white">
          System Status: <span className="text-nature-500 font-bold">Online</span>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Simulator Panel */}
        <section className="lg:col-span-3 flex flex-col gap-6">
          <ControlPanel sensorData={sensorData} setSensorData={setSensorData} />
        </section>

        {/* Center: Dashboard */}
        <section className="lg:col-span-6 flex flex-col gap-6">
          <Dashboard sensorData={sensorData} historyData={historyData} />
        </section>

        {/* Right: AI Panel */}
        <section className="lg:col-span-3 flex flex-col gap-6">
          <AIPanel sensorData={sensorData} />
        </section>
        
      </main>
    </div>
  );
}

export default App;
