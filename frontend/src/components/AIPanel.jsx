import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Search, CloudLightning } from 'lucide-react';

function AIPanel({ sensorData, anomaly, wqi, historyData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [envType, setEnvType] = useState('Ikan Tropis');

  const analyzeData = async () => {
    setLoading(true);
    setError(null);
    // Don't clear analysis so UI doesn't jump, just show loading state on button

    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          environment_type: envType,
          current_data: {
            ...sensorData,
            wqi: wqi
          },
          // Send last 10 records for predictive trend analysis
          historical_data: historyData ? historyData.slice(-10) : []
        })
      });

      if (!response.ok) {
        throw new Error('Gagal menganalisis data');
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan sistem');
    } finally {
      setLoading(false);
    }
  };

  // Determine filter replacement estimate based on WQI and TDS
  let filterEstimate = "14 Hari";
  let filterPercentage = "85%";
  if (wqi < 50 || sensorData.tds_ppm > 800) {
    filterEstimate = "Segera Ganti!";
    filterPercentage = "5%";
  } else if (wqi < 80 || sensorData.tds_ppm > 500) {
    filterEstimate = "5 Hari";
    filterPercentage = "30%";
  }

  return (
    <div className="glass-panel p-6 flex-1 flex flex-col relative overflow-hidden h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-bold text-water-800 dark:text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          Asisten AI Cloud
        </h2>
        
        <div className="flex items-center gap-2">
          <select 
            value={envType}
            onChange={(e) => setEnvType(e.target.value)}
            className="bg-white/50 dark:bg-slate-800/50 border border-purple-200 dark:border-slate-700 text-water-800 dark:text-slate-200 rounded-lg text-xs py-1.5 px-2 outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="Ikan Tropis">Ikan Tropis</option>
            <option value="Ikan Koi">Ikan Koi</option>
            <option value="Aquascape">Aquascape</option>
          </select>

          <button 
            onClick={analyzeData}
            disabled={loading}
            className="px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800/40 disabled:opacity-50 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1 border border-purple-200 dark:border-purple-800 shrink-0"
          >
            {loading ? (
              <><span className="w-3 h-3 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></span> Sync...</>
            ) : 'Analisis AI'}
          </button>
        </div>
      </div>
      
      {/* Anomaly Detection Banner */}
      {anomaly && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 bg-rose-500/10 border border-rose-500/50 p-3.5 rounded-xl flex items-start gap-3 shadow-sm"
        >
          <AlertTriangle className="text-rose-500 shrink-0 mt-0.5 animate-pulse" size={18} />
          <div>
            <h4 className="text-sm font-bold text-rose-700 dark:text-rose-400">Peringatan Edge Anomaly</h4>
            <p className="text-xs text-rose-600 dark:text-rose-300 mt-1 leading-relaxed">{anomaly}</p>
          </div>
        </motion.div>
      )}
      
      <div className="flex-1 bg-white/50 dark:bg-slate-800/50 rounded-2xl p-4 mb-4 text-sm text-water-800 dark:text-slate-200 flex flex-col gap-4 overflow-y-auto border border-white dark:border-slate-700 custom-scrollbar relative">
        
        {/* Cached Badge */}
        {analysis?.cached && (
          <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-200/50 dark:bg-slate-700/50 px-2 py-1 rounded-md">
            <CloudLightning size={12} />
            CACHED (RATE LIMITED)
          </div>
        )}

        {!analysis && !loading && !error && (
          <div className="text-center text-water-400 dark:text-slate-500 my-auto px-4">
            Klik "Analisis AI" untuk mengirim data telemetri ke Cloud Engine. AI akan melakukan prediksi tren & analisis akar masalah.
          </div>
        )}

        {loading && !analysis && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-purple-500 dark:text-purple-400 my-auto">
            <div className="w-6 h-6 border-2 border-purple-500 dark:border-purple-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="animate-pulse font-medium text-xs">Memproses Time-Series Analytics...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl border border-red-100 dark:border-red-900/50 flex flex-col gap-2">
            <div className="font-bold flex items-center gap-2">
              <AlertTriangle size={18} />
              Analisis Gagal
            </div>
            <p className="text-xs leading-relaxed">{error}</p>
          </div>
        )}

        {analysis && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm border border-purple-50 dark:border-slate-700">
              <span className="font-semibold text-water-900 dark:text-slate-200">Status Lingkungan</span>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase
                  ${(analysis.status_level === 'CRITICAL' || analysis.status_level === 'KRITIS') ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' : 
                    (analysis.status_level === 'WARNING' || analysis.status_level === 'WASPADA') ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 
                    'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}`}
                >
                  {analysis.status_level}
                </span>
                <span className="text-xs font-mono bg-water-50 dark:bg-slate-800 px-2 py-1 rounded-md text-water-600 dark:text-water-400">
                  Risiko: {analysis.risk_percentage}%
                </span>
              </div>
            </div>

            {/* Narrative Analysis */}
            <div>
              <h3 className="text-xs font-bold text-water-400 dark:text-slate-500 uppercase tracking-wider mb-2">Ringkasan Eksekutif</h3>
              <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl rounded-tl-none shadow-sm border border-purple-100 dark:border-slate-700 leading-relaxed text-water-700 dark:text-slate-300">
                {analysis.narrative_analysis}
              </div>
            </div>

            {/* Predictive Insight */}
            {analysis.predictive_insight && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} delay={0.2}
                className="bg-blue-50/50 dark:bg-blue-900/10 p-3 rounded-xl border border-blue-200 dark:border-blue-800/30"
              >
                <h3 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <TrendingUp size={14} /> Predictive Analytics
                </h3>
                <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                  {analysis.predictive_insight}
                </p>
              </motion.div>
            )}

            {/* Root Cause Analysis */}
            {analysis.root_cause_analysis && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} delay={0.3}
                className="bg-rose-50/50 dark:bg-rose-900/10 p-3 rounded-xl border border-rose-200 dark:border-rose-800/30"
              >
                <h3 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Search size={14} /> Root Cause Analysis (RCA)
                </h3>
                <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed font-medium">
                  {analysis.root_cause_analysis}
                </p>
              </motion.div>
            )}

            {/* Recommended Actions */}
            {analysis.recommended_actions && analysis.recommended_actions.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-water-400 dark:text-slate-500 uppercase tracking-wider mb-2 mt-2">Daftar Tindakan Cloud Control</h3>
                <ul className="flex flex-col gap-2">
                  {analysis.recommended_actions.map((action, idx) => (
                    <li 
                      key={idx}
                      className="flex items-start gap-2 bg-purple-50/50 dark:bg-purple-900/10 p-2.5 rounded-lg border border-purple-100/50 dark:border-purple-800/30"
                    >
                      <span className="mt-0.5 text-purple-500 dark:text-purple-400">•</span>
                      <span className="text-water-800 dark:text-slate-300">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <div className="flex flex-col gap-3 shrink-0">
        <div className="bg-white/60 dark:bg-slate-800/60 rounded-xl p-3 border border-white dark:border-slate-700">
          <h3 className="text-xs font-bold text-water-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Edge Prediction Models
          </h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center bg-white/40 dark:bg-slate-900/40 p-2 rounded-lg">
              <span className="text-water-700 dark:text-slate-300 font-medium">Sisa Umur Filter</span>
              <span className={`font-bold ${filterPercentage === '5%' ? 'text-rose-600 animate-pulse' : filterPercentage === '30%' ? 'text-amber-600' : 'text-emerald-600'}`}>
                {filterPercentage} - {filterEstimate}
              </span>
            </div>
            <div className="flex justify-between items-center bg-white/40 dark:bg-slate-900/40 p-2 rounded-lg">
              <span className="text-water-700 dark:text-slate-300 font-medium">Koneksi Cloud AI</span>
              <span className="font-bold text-green-600 dark:text-green-400 flex items-center gap-1">
                Connected <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIPanel;