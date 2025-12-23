import React, { useState, useEffect } from 'react';
import { numberToIEEE754, calculateScientific } from '../utils/binaryUtils';
import BitRow from './BitRow';

const NumberInspector: React.FC = () => {
  const [inputVal, setInputVal] = useState<string>('0.1');
  const [num, setNum] = useState<number>(0.1);

  useEffect(() => {
    const parsed = parseFloat(inputVal);
    if (!isNaN(parsed)) {
      setNum(parsed);
    } else {
      setNum(0); // fallback or handle error gracefully
    }
  }, [inputVal]);

  const ieeeData = numberToIEEE754(num);
  const scientific = calculateScientific(num);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter a JavaScript Number
        </label>
        <input 
          type="text" // keep as text to allow typing like "0."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="w-full text-2xl p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
        />
        <div className="mt-2 text-xs text-gray-500 flex gap-2">
          <button onClick={() => setInputVal('0.1')} className="hover:text-indigo-600 underline">0.1</button>
          <button onClick={() => setInputVal('0.2')} className="hover:text-indigo-600 underline">0.2</button>
          <button onClick={() => setInputVal('9007199254740991')} className="hover:text-indigo-600 underline">MAX_SAFE_INTEGER</button>
          <button onClick={() => setInputVal('Infinity')} className="hover:text-indigo-600 underline">Infinity</button>
          <button onClick={() => setInputVal('NaN')} className="hover:text-indigo-600 underline">NaN</button>
        </div>
      </div>

      <BitRow data={ieeeData} showLegend={true} label="IEEE 754 Representation (64-bit)" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-indigo-50 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-3">Formula Breakdown</h4>
          <div className="font-mono text-sm space-y-2 text-indigo-800">
            <p>
              <span className="font-bold">Val</span> = (-1)<sup>{ieeeData.sign}</sup> × (1 + F) × 2<sup>(E - 1023)</sup>
            </p>
            <div className="border-t border-indigo-200 my-2 pt-2">
              <p>Sign (S): <span className="font-bold">{ieeeData.sign}</span> ({ieeeData.sign === '0' ? '+' : '-'})</p>
              <p>Exponent (E): <span className="font-bold">{parseInt(ieeeData.exponent, 2)}</span></p>
              <p>Stored Exponent: <span className="font-bold">{scientific.storedExponent}</span></p>
              <p>Mantissa (F): <span className="break-all text-xs">0.{ieeeData.mantissa}</span></p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="font-bold text-gray-800 mb-3">Precision Insight</h4>
          <p className="text-sm text-gray-600 mb-2">
            The computer stores this number as:
          </p>
          <p className="font-mono text-xs bg-white p-2 border rounded text-gray-800 break-all">
            {(scientific.implicitLeading * Math.pow(2, scientific.storedExponent) * (1 + parseInt(ieeeData.mantissa, 2) / Math.pow(2, 52))).toPrecision(21)}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            *Standard display rounds this slightly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NumberInspector;