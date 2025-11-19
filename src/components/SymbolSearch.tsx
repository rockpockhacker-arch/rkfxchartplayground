'use client';

import { useState, useEffect } from 'react';
import Select from 'react-select';

interface Instrument {
  label: string;
  value: string;
}

interface SymbolSearchProps {
  onSymbolChange: (symbol: string) => void;
}

const staticInstruments = [
  { label: 'EUR/USD', value: 'eurusd' },
  { label: 'BTC/USD', value: 'btcusd' },
  { label: 'Gold', value: 'gold' },
];

export const SymbolSearch = ({ onSymbolChange }: SymbolSearchProps) => {
  const [selectedSymbol, setSelectedSymbol] = useState<Instrument | null>(staticInstruments[0]);

  useEffect(() => {
    if (selectedSymbol) {
      onSymbolChange(selectedSymbol.value);
    }
  }, [selectedSymbol, onSymbolChange]);

  const handleChange = (selectedOption: Instrument | null) => {
    setSelectedSymbol(selectedOption);
  };

  return (
    <Select
      options={staticInstruments}
      value={selectedSymbol}
      onChange={handleChange}
      placeholder="Search for a symbol..."
    />
  );
};
