import React, { useState, useEffect, useRef } from 'react';
import GaugeMeter from './GaugeMeter';
import TrendChart from './TrendChart';
import { Terminal, Activity, Info, CheckCircle, AlertTriangle, XCircle, Clock, Droplets } from 'lucide-react';

const Dashboard = ({ sensorData, historyData, events = [], isOnline = true, wqi = 100, manualPump = false }) => {
  // Status logic based on dummy thresholds
  const ammonia = sensorData.ammonia_ppm;
  let status = "Aman";
  let statusColor = "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800";
  let dotColor = "bg-emerald-500";
  let gaugeColor = "#10b981"; // emerald
  
  if (ammonia >= 0.2 && ammonia <= 1.0) {
    status = "Waspada";
    statusColor = "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800";
    dotColor = "bg-amber-500";
    gaugeColor = "#f59e0b"; // amber
  } else if (ammonia > 1.0) {
    status = "Kritis";
    statusColor = "text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800";
    dotColor = "bg-rose-500";
    gaugeColor = "#ef4444"; // rose
  }

  // Terminal Logs state
  const [terminalLogs, setTerminalLogs] = useState([]);
  const terminalContainerRef = useRef(null);
  
  // Use refs so the interval doesn't reset when sliding or when data updates
  const sensorDataRef = useRef(sensorData);
  const wqiRef = useRef(wqi);
  
  useEffect(() => {
    sensorDataRef.current = sensorData;
    wqiRef.current = wqi;
  }, [sensorData, wqi]);

  // Auto-scroll terminal natively without affecting the parent page
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Handle Manual Pump command logging
  const prevManualPump = useRef(manualPump);
  useEffect(() => {
    if (isOnline && manualPump !== prevManualPump.current) {
      const timestamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
      const action = manualPump ? "ON" : "OFF";
      setTerminalLogs(prev => [...prev.slice(-49), `[${timestamp}] PUBLISH topic: actuators/pump -> {"state": "${action}", "source": "rpc_manual"}`]);
      prevManualPump.current = manualPump;
    }
  }, [manualPump, isOnline]);

  // Simulate incoming MQTT messages at a stable interval
  useEffect(() => {
    let interval;
    if (isOnline) {
      interval = setInterval(() => {
        const currentData = sensorDataRef.current;
        const currentWqi = wqiRef.current;
        const timestamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
        const jsonString = JSON.stringify({
          temp: currentData.temperature_celsius,
          ph: currentData.ph_level,
          nh3: currentData.ammonia_ppm,
          tds: currentData.tds_ppm,
          ec: currentData.tds_ppm * 2,
          salinity: parseFloat((currentData.tds_ppm / 1000).toFixed(2)),
          turbidity: currentData.turbidity_ntu,
          wqi: currentWqi,
          ts: Date.now()
        });
        setTerminalLogs(prev => [...prev.slice(-49), `[${timestamp}] RECEIVE topic: sensors/water_quality -> ${jsonString}`]);
      }, 2000); // Synced exactly to 2 seconds like the history chart
    }
    return () => clearInterval(interval);
  }, [isOnline]); // Removed wqi dependency to prevent stuttering

  const getEventIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={16} className="text-emerald-500" />;
      case 'error': case 'critical': return <XCircle size={16} className="text-rose-500" />;
      case 'warning': return <AlertTriangle size={16} className="text-amber-500" />;
      default: return <Info size={16} className="text-blue-500" />;
    }
  };

  // WQI Styling
  let wqiColor = "text-emerald-500";
  let wqiText = "Sangat Baik";
  if (wqi < 50) { wqiColor = "text-rose-500"; wqiText = "Buruk"; }
  else if (wqi < 80) { wqiColor = "text-amber-500"; wqiText = "Sedang"; }

  return (
    <div className="glass-panel p-6 flex-1 relative overflow-y-auto overflow-x-hidden group flex flex-col min-h-0 custom-scrollbar">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-water-300/10 dark:bg-water-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-nature-300/10 dark:bg-nature-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between mb-6 relative z-10 gap-4 shrink-0">
        <h2 className="text-lg font-bold text-water-800 dark:text-water-100 flex items-center gap-2">
          <Activity size={20} className="text-water-500" />
          Dashboard Langsung
        </h2>
        
        <div className={`px-3 py-1 rounded-full border text-xs font-bold flex items-center gap-2 shadow-sm ${statusColor}`}>
          <span className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`}></span>
          Status: {status}
        </div>
      </div>

      {/* WQI Score Card & Computed Data */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 relative z-10 shrink-0">
        <div className="md:col-span-2 bg-white/80 dark:bg-slate-800/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 border-4 border-slate-200 dark:border-slate-700 flex items-center justify-center relative">
              {/* Simple CSS radial progress indicator for WQI */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-200 dark:text-slate-700" />
                <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="4" className={wqiColor} strokeDasharray="113" strokeDashoffset={113 - (113 * wqi) / 100} strokeLinecap="round" />
              </svg>
              <span className={`text-sm font-bold ${wqiColor}`}>{wqi}</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                Water Quality Index (WQI)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Skor agregasi kualitas air: <span className={`font-semibold ${wqiColor}`}>{wqiText}</span></p>
            </div>
          </div>
          <Droplets className={wqiColor} size={24} opacity={0.2} />
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-center gap-2">
           <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">TDS Sensor:</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">{sensorData.tds_ppm} ppm</span>
           </div>
           <div className="flex justify-between items-center text-xs border-t border-slate-100 dark:border-slate-700 pt-2">
              <span className="text-slate-500 font-medium">Kalkulasi EC/DHL:</span>
              <span className="font-bold text-emerald-600">{sensorData.tds_ppm * 2} µS/cm</span>
           </div>
           <div className="flex justify-between items-center text-xs border-t border-slate-100 dark:border-slate-700 pt-2">
              <span className="text-slate-500 font-medium">Kalkulasi Salinitas:</span>
              <span className="font-bold text-blue-600">{(sensorData.tds_ppm / 1000).toFixed(2)} ppt</span>
           </div>
        </div>
      </div>
      
      {/* Gauges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10 mb-6 shrink-0">
        <GaugeMeter 
          value={sensorData.temperature_celsius} 
          min={20} max={35} 
          label="Suhu" 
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
          label="Amonia" 
          unit="ppm" 
          color={gaugeColor}
        />
        <GaugeMeter 
          value={sensorData.turbidity_ntu} 
          min={0} max={100} 
          label="Kekeruhan" 
          unit="NTU" 
          color="#94a3b8"
        />
      </div>
      
      {/* Trend Chart */}
      <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-white/50 dark:border-slate-700/50 shadow-sm relative z-10 flex flex-col min-h-[250px] mb-6 shrink-0">
        <h3 className="text-sm font-medium text-water-600 dark:text-water-400 mb-4 flex items-center gap-2">
          <Activity size={16} />
          Tren Kualitas Air
        </h3>
        <div className="flex-1 h-full w-full">
          <TrendChart data={historyData} />
        </div>
      </div>

      {/* Terminal & Logs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10 shrink-0">
        
        {/* Terminal MQTT */}
        <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-inner flex flex-col overflow-hidden h-64">
          <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
            <Terminal size={14} className="text-slate-400" />
            <span className="text-xs font-mono text-slate-300">Terminal MQTT (Live)</span>
            {!isOnline && (
              <span className="ml-auto text-xs text-rose-400 animate-pulse flex items-center gap-1">
                <XCircle size={12} /> Disconnected
              </span>
            )}
            {isOnline && (
              <span className="ml-auto text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Online
              </span>
            )}
          </div>
          <div ref={terminalContainerRef} className="p-4 overflow-y-auto font-mono text-xs flex-1 custom-scrollbar scroll-smooth">
            {!isOnline ? (
              <div className="text-rose-400/80 italic">Koneksi ke MQTT Broker terputus... Mencoba menghubungkan kembali...</div>
            ) : (
              <div className="flex flex-col gap-1">
                <div className="text-emerald-500/80 mb-2">Connected to tcp://broker.emqx.io:1883</div>
                <div className="text-blue-400/80 mb-2">Subscribed to topic: sensors/water_quality</div>
                {terminalLogs.map((log, i) => (
                  <div key={i} className={`break-all px-1 rounded transition-colors ${log.includes('PUBLISH') ? 'text-purple-300 bg-purple-900/30' : 'text-slate-300 hover:bg-slate-800/50'}`}>
                    {log}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Data Logger / Event History */}
        <div className="bg-white/60 dark:bg-slate-800/60 rounded-2xl border border-white/50 dark:border-slate-700/50 shadow-sm flex flex-col h-64">
          <div className="px-4 py-3 border-b border-white/40 dark:border-slate-700/50 flex items-center justify-between bg-white/40 dark:bg-slate-800/40 rounded-t-2xl">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Clock size={16} className="text-water-500" />
              Data Logger / Riwayat Kejadian
            </h3>
            <span className="text-xs bg-water-100 dark:bg-water-900/30 text-water-600 dark:text-water-400 px-2 py-0.5 rounded-full font-medium">
              {events.length} logs
            </span>
          </div>
          <div className="p-2 overflow-y-auto flex-1 custom-scrollbar">
            {events.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 italic">
                Belum ada kejadian tercatat
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {events.map((event, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-700/50 transition-colors border border-transparent hover:border-white/60 dark:hover:border-slate-600/50 shadow-sm">
                    <div className="mt-0.5">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 dark:text-slate-200">{event.message}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;