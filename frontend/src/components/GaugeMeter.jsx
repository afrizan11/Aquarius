import React from 'react';

const GaugeMeter = ({ value, min = 0, max = 100, label, unit, color = '#3b82f6' }) => {
  const radius = 60;
  const strokeWidth = 12;
  const circumference = Math.PI * radius; // 188.495
  
  // Clamp value between min and max
  const clampedValue = Math.max(min, Math.min(max, value));
  
  // Calculate percentage (0 to 1)
  const percentage = (clampedValue - min) / (max - min);
  
  // Calculate dash offset (starts from circumference and goes to 0)
  const dashoffset = circumference - (percentage * circumference);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white/60 dark:bg-slate-800/60 rounded-2xl border border-white/50 dark:border-slate-700/50 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/40 dark:bg-slate-700/40 rounded-full blur-xl"></div>
      
      <span className="text-sm font-medium text-water-600 dark:text-water-400 mb-3 z-10">{label}</span>
      
      <div className="relative flex items-end justify-center z-10" style={{ width: '100%', maxWidth: '140px', aspectRatio: '2/1' }}>
        <svg
          viewBox="0 0 140 70"
          className="w-full h-full overflow-visible"
        >
          {/* Background Arc */}
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke="currentColor"
            className="text-gray-200 dark:text-slate-700"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          
          {/* Foreground Arc */}
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Value Overlay */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end pointer-events-none pb-0">
          <span className="text-2xl font-display font-bold leading-none" style={{ color: color }}>
            {value.toFixed(1)}
          </span>
          <span className="text-xs font-medium text-water-500 dark:text-slate-400 mt-1">{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default GaugeMeter;