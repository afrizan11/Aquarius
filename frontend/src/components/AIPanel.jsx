import React, { useState } from 'react';
import { motion } from 'framer-motion';

function AIPanel({ sensorData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const analyzeData = async () => {
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          aquarium_profile: {
            water_type: sensorData.water_type,
            capacity_liters: 100
          },
          sensor_data: sensorData,
          trend: { ammonia: 'stable', tds: 'stable' }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to analyze data');
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6 flex-1 flex flex-col relative overflow-hidden h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
      
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-water-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          AI Assistant
        </h2>
        <button 
          onClick={analyzeData}
          disabled={loading}
          className="px-3 py-1.5 bg-purple-100 text-purple-700 hover:bg-purple-200 disabled:opacity-50 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1"
        >
          {loading ? 'Analyzing...' : 'Analyze Now'}
        </button>
      </div>
      
      <div className="flex-1 bg-white/50 rounded-2xl p-4 mb-4 text-sm text-water-800 flex flex-col gap-4 overflow-y-auto border border-white">
        {!analysis && !loading && !error && (
          <div className="text-center text-water-400 my-auto">
            Click "Analyze Now" to get an AI-powered assessment of your current water parameters.
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-purple-500 my-auto">
            <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="animate-pulse font-medium">Processing telemetry...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        {analysis && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm border border-purple-50">
              <span className="font-semibold text-water-900">Status</span>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase
                  ${analysis.status_level === 'CRITICAL' ? 'bg-red-100 text-red-700' : 
                    analysis.status_level === 'WARNING' ? 'bg-amber-100 text-amber-700' : 
                    'bg-green-100 text-green-700'}`}
                >
                  {analysis.status_level}
                </span>
                <span className="text-xs font-mono bg-water-50 px-2 py-1 rounded-md text-water-600">
                  Risk: {analysis.risk_percentage}%
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-water-400 uppercase tracking-wider mb-2">Executive Summary</h3>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.2, duration: 0.5 }}
                className="bg-white p-3.5 rounded-xl rounded-tl-none shadow-sm border border-purple-100 leading-relaxed text-water-700"
              >
                {analysis.narrative_analysis}
              </motion.div>
            </div>

            {analysis.recommended_actions && analysis.recommended_actions.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-water-400 uppercase tracking-wider mb-2 mt-2">Action Checklist</h3>
                <ul className="flex flex-col gap-2">
                  {analysis.recommended_actions.map((action, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + (idx * 0.1) }}
                      className="flex items-start gap-2 bg-purple-50/50 p-2.5 rounded-lg border border-purple-100/50"
                    >
                      <span className="mt-0.5 text-purple-500">•</span>
                      <span className="text-water-800">{action}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default AIPanel;
