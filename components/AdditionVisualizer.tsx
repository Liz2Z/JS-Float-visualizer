import React, { useState } from 'react';
import { numberToIEEE754, calculateScientific } from '../utils/binaryUtils';
import BitRow from './BitRow';
import { explainFloatingPointMath } from '../services/geminiService';

const AdditionVisualizer: React.FC = () => {
  const [valA, setValA] = useState<string>('0.1');
  const [valB, setValB] = useState<string>('0.2');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const numA = parseFloat(valA) || 0;
  const numB = parseFloat(valB) || 0;
  const result = numA + numB;

  const dataA = numberToIEEE754(numA);
  const dataB = numberToIEEE754(numB);
  const dataResult = numberToIEEE754(result);

  const sciA = calculateScientific(numA);
  const sciB = calculateScientific(numB);
  
  // Basic difference logic to show shifting
  const expDiff = Math.abs(sciA.rawExponent - sciB.rawExponent);
  
  const handleAskAI = async () => {
    setLoading(true);
    setExplanation(null);
    const text = await explainFloatingPointMath(numA, numB, result);
    setExplanation(text);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Addition Simulator</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Number A</label>
            <input 
              type="number" 
              value={valA} 
              onChange={(e) => setValA(e.target.value)}
              className="mt-1 w-full p-2 border rounded"
            />
          </div>
          <div className="flex items-center justify-center pt-6">
            <span className="text-2xl font-bold text-gray-400">+</span>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Number B</label>
            <input 
              type="number" 
              value={valB} 
              onChange={(e) => setValB(e.target.value)}
              className="mt-1 w-full p-2 border rounded"
            />
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg mb-6 text-center">
          <p className="text-sm text-blue-800 uppercase font-bold tracking-wider mb-1">Result in JavaScript</p>
          <p className="text-3xl font-mono text-blue-900">{result}</p>
          {result !== (parseFloat((numA + numB).toPrecision(12))) && (
             <p className="text-xs text-red-500 mt-2 font-bold">
               ⚠️ Precise Math result: {(parseFloat(valA) + parseFloat(valB)).toString()}
             </p>
          )}
        </div>

        <div className="flex justify-center mb-8">
           <button 
             onClick={handleAskAI}
             disabled={loading}
             className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center gap-2 disabled:opacity-50"
           >
             {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
             ) : (
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
               </svg>
             )}
             Ask AI: Why this result?
           </button>
        </div>

        {explanation && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8 prose prose-sm max-w-none">
            <h3 className="text-indigo-900 font-bold mb-2">Gemini Explanation</h3>
            <p className="whitespace-pre-wrap text-indigo-800">{explanation}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Binary Alignment</h3>
        
        <BitRow data={dataA} label={`Num A (${numA})`} />
        <BitRow data={dataB} label={`Num B (${numB})`} />
        
        <div className="my-6 border-t-2 border-dashed border-gray-300 relative">
          <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 bg-white px-3 text-gray-500 text-xs uppercase tracking-widest">
            Processing
          </div>
        </div>

        <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
               <div className="bg-green-100 p-2 rounded text-green-800 text-xs font-mono whitespace-nowrap">
                  Exp A: {sciA.rawExponent}
               </div>
               <div className="bg-green-100 p-2 rounded text-green-800 text-xs font-mono whitespace-nowrap">
                  Exp B: {sciB.rawExponent}
               </div>
               <div className="text-sm text-gray-600 pt-1">
                  Difference: {expDiff} (Smaller number's mantissa shifted right by {expDiff} places)
               </div>
            </div>
        </div>

        <BitRow data={dataResult} label={`Result (${result})`} showLegend />
      </div>
    </div>
  );
};

export default AdditionVisualizer;