import { IEEE754Parts } from '../types';

export const numberToIEEE754 = (num: number): IEEE754Parts => {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setFloat64(0, num, false); // Big Endian for readability left-to-right

  let binary = '';
  for (let i = 0; i < 8; i++) {
    const byte = view.getUint8(i);
    binary += byte.toString(2).padStart(8, '0');
  }

  const hex = Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

  return {
    sign: binary.substring(0, 1),
    exponent: binary.substring(1, 12),
    mantissa: binary.substring(12),
    fullBinary: binary,
    hex: hex,
    value: num
  };
};

export const calculateScientific = (num: number) => {
  if (num === 0) return { mantissa: '0', exponent: '0' };
  if (!Number.isFinite(num)) return { mantissa: 'NaN/Inf', exponent: 'N/A' };
  
  const parts = numberToIEEE754(num);
  const exponentBits = parts.exponent;
  const mantissaBits = parts.mantissa;
  
  const exponentVal = parseInt(exponentBits, 2);
  const bias = 1023;
  const storedExponent = exponentVal - bias;

  // Calculate actual mantissa value (1.xxxxx)
  let mantissaVal = 1;
  for(let i=0; i<mantissaBits.length; i++) {
    if(mantissaBits[i] === '1') {
      mantissaVal += Math.pow(2, -(i+1));
    }
  }

  return {
    rawExponent: exponentVal,
    storedExponent: storedExponent,
    fraction: mantissaBits,
    implicitLeading: (exponentVal === 0) ? 0 : 1 // 0 for denormalized, 1 for normalized
  };
};

// Helper to format binary string with spaces for readability
export const formatBinary = (bin: string): string => {
  // Sign (1) | Exponent (11) | Mantissa (52)
  if (bin.length !== 64) return bin;
  return `${bin[0]} | ${bin.substring(1, 12)} | ${bin.substring(12)}`;
};