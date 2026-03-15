import React from 'react';

const CustomSlider = ({ label, value, min, max, step = 1, onChange, unit = '' }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  
  return (
    <div className="flex flex-col gap-2 w-full mb-2">
      <div className="flex justify-between items-end">
        <label className="text-sm font-semibold text-water-800 dark:text-water-100">{label}</label>
        <span className="text-sm font-bold text-water-600 dark:text-water-300 font-display bg-water-100 dark:bg-slate-700 px-2 py-0.5 rounded-md shadow-sm border border-water-200 dark:border-slate-600">
          {value}{unit}
        </span>
      </div>
      
      <div className="relative flex items-center h-6 group">
        {/* Track background */}
        <div className="absolute w-full h-2.5 bg-water-100 dark:bg-slate-700 rounded-full overflow-hidden border border-water-200 dark:border-slate-600 shadow-inner">
          {/* Active track */}
          <div 
            className="h-full bg-gradient-to-r from-water-400 to-nature-400 dark:from-water-500 dark:to-nature-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        {/* Custom Thumb */}
        <div 
          className="absolute h-5 w-5 bg-white dark:bg-slate-200 border-[3px] border-water-500 dark:border-water-400 rounded-full shadow-md pointer-events-none group-hover:scale-110 transition-transform"
          style={{ left: `calc(${percentage}% - 10px)` }}
        />
        
        {/* Actual Input */}
        <input 
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10"
        />
      </div>
      
      <div className="flex justify-between text-[10px] text-water-400 dark:text-slate-500 font-medium px-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};

export default CustomSlider;