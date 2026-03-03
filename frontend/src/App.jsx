import React from 'react';

function App() {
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
          <div className="glass-panel p-6 flex-1 flex flex-col">
            <h2 className="text-lg font-bold text-water-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-water-500"></span>
              Environment Controls
            </h2>
            <div className="flex-1 flex flex-col items-center justify-center text-water-400/50">
              <p className="text-sm">Simulator controls will appear here</p>
            </div>
          </div>
        </section>

        {/* Center: Dashboard */}
        <section className="lg:col-span-6 flex flex-col gap-6">
          {/* Main Visual/Stats */}
          <div className="glass-panel p-6 flex-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-water-300/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-nature-300/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
            
            <h2 className="text-lg font-bold text-water-800 mb-4 relative z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-nature-500"></span>
              Live Dashboard
            </h2>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {/* Temp Widget Placeholder */}
              <div className="bg-white/60 p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col">
                <span className="text-sm font-medium text-water-600 mb-1">Temperature</span>
                <span className="text-3xl font-display font-bold text-water-900">24.5°C</span>
              </div>
              
              {/* pH Widget Placeholder */}
              <div className="bg-white/60 p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col">
                <span className="text-sm font-medium text-water-600 mb-1">pH Level</span>
                <span className="text-3xl font-display font-bold text-water-900">7.2</span>
              </div>
            </div>
            
            <div className="mt-6 flex-1 bg-white/40 rounded-2xl border border-white/50 flex items-center justify-center text-water-400/50">
              <p className="text-sm">Charts and visualizations</p>
            </div>
          </div>
        </section>

        {/* Right: AI Panel */}
        <section className="lg:col-span-3 flex flex-col gap-6">
          <div className="glass-panel p-6 flex-1 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-water-400 via-nature-400 to-water-400"></div>
            
            <h2 className="text-lg font-bold text-water-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              AI Assistant
            </h2>
            
            <div className="flex-1 bg-white/50 rounded-2xl p-4 mb-4 text-sm text-water-700 flex flex-col gap-3">
              <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm inline-block self-start border border-water-100">
                Hi! I'm monitoring the aquarium. The water parameters look great today.
              </div>
            </div>
            
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask about the aquarium..." 
                className="w-full bg-white/80 border border-water-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-water-400 focus:border-transparent placeholder:text-water-300 transition-all shadow-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-water-500 text-white flex items-center justify-center hover:bg-water-600 transition-colors">
                ↑
              </button>
            </div>
          </div>
        </section>
        
      </main>
    </div>
  );
}

export default App;
