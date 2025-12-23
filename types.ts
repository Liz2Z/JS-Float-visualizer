export interface IEEE754Parts {
  sign: string;
  exponent: string;
  mantissa: string;
  fullBinary: string;
  hex: string;
  value: number;
}

export interface AdditionStep {
  label: string;
  binary: string;
  description: string;
  highlightRange?: [number, number]; // start index, end index
}

export enum TabView {
  INSPECTOR = 'INSPECTOR',
  ADDITION = 'ADDITION'
}