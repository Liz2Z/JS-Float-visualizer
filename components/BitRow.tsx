import React from 'react';
import { IEEE754Parts } from '../types';

interface BitRowProps {
  data: IEEE754Parts;
  label?: string;
  showLegend?: boolean;
}

const BitRow: React.FC<BitRowProps> = ({ data, label, showLegend = false }) => {
  return (
    <div className="flex flex-col gap-2 mb-6">
      {label && <h3 className="font-semibold text-gray-700 text-sm">{label}</h3>}
      
      <div className="overflow-x-auto bit-scroll pb-2">
        <div className="flex min-w-max border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {/* Sign Bit */}
          <div className="flex flex-col items-center">
            <div className="bg-red-500 text-white w-8 h-8 flex items-center justify-center text-xs font-mono font-bold border-r border-red-600" title="Sign Bit (1 bit)">
              {data.sign}
            </div>
          </div>

          {/* Exponent Bits */}
          <div className="flex">
            {data.exponent.split('').map((bit, idx) => (
              <div 
                key={`exp-${idx}`} 
                className={`w-6 h-8 flex items-center justify-center text-xs font-mono border-r border-green-600/30 ${idx % 2 === 0 ? 'bg-green-500' : 'bg-green-600'} text-white`}
                title={`Exponent Bit ${idx + 1}`}
              >
                {bit}
              </div>
            ))}
          </div>

          {/* Mantissa Bits */}
          <div className="flex">
            {data.mantissa.split('').map((bit, idx) => (
              <div 
                key={`man-${idx}`} 
                className={`w-4 h-8 flex items-center justify-center text-[10px] font-mono border-r border-blue-600/20 ${idx % 4 === 0 ? 'border-r-blue-600/50' : ''} ${idx % 2 === 0 ? 'bg-blue-500' : 'bg-blue-600'} text-white`}
                title={`Mantissa Bit ${idx + 1}`}
              >
                {bit}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showLegend && (
        <div className="flex gap-4 text-xs mt-1">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>Sign (1)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>Exponent (11)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Mantissa/Fraction (52)</span>
          </div>
        </div>
      )}
      
      <div className="flex justify-between text-xs text-gray-500 font-mono mt-1">
        <span>Hex: 0x{data.hex}</span>
        <span>Value: {data.value}</span>
      </div>
    </div>
  );
};

export default BitRow;