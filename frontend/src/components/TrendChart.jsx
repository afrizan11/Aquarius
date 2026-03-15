import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TrendChart = ({ data }) => {
  // We can use a context or check document class for dark mode to style recharts, 
  // but simpler to use generic colors that work on both, or semi-transparent.
  // We'll use CSS variables or current theme conceptually, but Recharts needs actual values.
  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#cbd5e1' : '#94a3b8';
  const gridColor = isDark ? '#334155' : '#e5e7eb';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipColor = isDark ? '#f8fafc' : '#0f172a';

  return (
    <div className="w-full h-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 10,
            left: -20,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} opacity={0.5} />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 10, fill: textColor }} 
            tickLine={false} 
            axisLine={false} 
            minTickGap={20}
          />
          <YAxis 
            yAxisId="left" 
            tick={{ fontSize: 10, fill: textColor }} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            tick={{ fontSize: 10, fill: textColor }} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: tooltipBg, color: tooltipColor, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
            itemStyle={{ fontWeight: 500 }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px', color: textColor }} iconType="circle" />
          
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="ammonia"
            name="Amonia (ppm)"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
            isAnimationActive={false}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="tds"
            name="TDS (ppm)"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;