'use client';

import { useState } from 'react';
import { Chart } from '@/components/Chart';
import { SymbolSearch } from '@/components/SymbolSearch';
import { Toolbar } from '@/components/Toolbar';
import { IndicatorModal } from '@/components/IndicatorModal';
import { Backtest } from '@/components/Backtest';
import { TradePanel } from '@/components/TradePanel';
import { TradeHistory } from '@/components/TradeHistory';

interface Trade {
  type: 'market' | 'limit';
  price?: number;
  side: 'buy' | 'sell';
  entryPrice?: number;
  exitPrice?: number;
  profit?: number;
}

export default function Home() {
  const [symbol, setSymbol] = useState('eurusd');
  const [isDrawing, setIsDrawing] = useState(false);
  const [isIndicatorModalOpen, setIsIndicatorModalOpen] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState<string | null>(null);
  const [startDate, setStartDate] = useState(new Date());
  const [trades, setTrades] = useState<Trade[]>([]);


  const handleDrawSupportResistance = () => {
    setIsDrawing(!isDrawing);
  };

  const handleOpenIndicatorModal = () => {
    setIsIndicatorModalOpen(true);
  };

  const handleCloseIndicatorModal = () => {
    setIsIndicatorModalOpen(false);
  };

  const handleSelectIndicator = (indicator: string) => {
    setSelectedIndicator(indicator);
    setIsIndicatorModalOpen(false);
  };

  const handlePlaceOrder = (order: Trade) => {
    setTrades([...trades, order]);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-4">
      <div className="w-full max-w-xs mb-4">
        <SymbolSearch onSymbolChange={setSymbol} />
      </div>
      <Toolbar
        onDrawSupportResistance={handleDrawSupportResistance}
        onOpenIndicatorModal={handleOpenIndicatorModal}
      />
      <Backtest onStartDateChange={setStartDate} />
      <div className="w-full h-[500px] mt-4">
        <Chart
          key={`${symbol}-${selectedIndicator}-${startDate}`}
          symbol={symbol}
          isDrawing={isDrawing}
          indicator={selectedIndicator}
          startDate={startDate}
          trades={trades}
          setTrades={setTrades}
        />
      </div>
      <IndicatorModal
        isOpen={isIndicatorModalOpen}
        onRequestClose={handleCloseIndicatorModal}
        onSelectIndicator={handleSelectIndicator}
      />
      <TradePanel onPlaceOrder={handlePlaceOrder} />
      <div className="mt-8 w-full">
        <h2 className="text-2xl font-bold mb-4 text-white">Trade History</h2>
        <TradeHistory trades={trades} />
      </div>
    </main>
  );
}
