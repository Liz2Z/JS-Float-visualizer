import React, { useState } from 'react';
import { TabView } from './types';
import NumberInspector from './components/NumberInspector';
import AdditionVisualizer from './components/AdditionVisualizer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.INSPECTOR);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
            JS Float Visualizer
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore how JavaScript stores numbers using IEEE 754 Double-Precision Floating-Point format. 
            Visualize binary representations and understand floating-point arithmetic quirks.
          </p>
        </header>

        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-1 mb-8 flex justify-center max-w-md mx-auto shadow-sm border border-gray-200">
          <button
            onClick={() => setActiveTab(TabView.INSPECTOR)}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
              activeTab === TabView.INSPECTOR
                ? 'bg-white text-indigo-600 shadow-md'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Number Inspector
          </button>
          <button
            onClick={() => setActiveTab(TabView.ADDITION)}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
              activeTab === TabView.ADDITION
                ? 'bg-white text-indigo-600 shadow-md'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Addition Simulator
          </button>
        </div>

        <main className="transition-all duration-300">
          {activeTab === TabView.INSPECTOR && <NumberInspector />}
          {activeTab === TabView.ADDITION && <AdditionVisualizer />}
        </main>
        
        <footer className="mt-12 text-center text-xs text-gray-400">
           <p>IEEE 754 Double Precision (64-bit) Visualization</p>
           <p>1 Sign Bit • 11 Exponent Bits • 52 Mantissa Bits</p>
        </footer>
      </div>
    </div>
  );
};

export default App;