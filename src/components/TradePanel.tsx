'use client';

import { useState } from 'react';

interface TradePanelProps {
  onPlaceOrder: (order: { type: 'market' | 'limit'; price?: number; side: 'buy' | 'sell' }) => void;
}

export const TradePanel = ({ onPlaceOrder }: TradePanelProps) => {
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [price, setPrice] = useState<number | ''>('');

  const handlePlaceOrder = (side: 'buy' | 'sell') => {
    onPlaceOrder({ type: orderType, price: price || undefined, side });
    setPrice('');
  };

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded-md w-64">
      <h3 className="text-lg font-bold mb-2">Trade Panel</h3>
      <div className="flex mb-2">
        <button
          onClick={() => setOrderType('market')}
          className={`flex-1 py-1 ${orderType === 'market' ? 'bg-blue-500' : 'bg-gray-700'}`}
        >
          Market
        </button>
        <button
          onClick={() => setOrderType('limit')}
          className={`flex-1 py-1 ${orderType === 'limit' ? 'bg-blue-500' : 'bg-gray-700'}`}
        >
          Limit
        </button>
      </div>
      {orderType === 'limit' && (
        <div className="mb-2">
          <label htmlFor="price" className="block mb-1">Price:</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full bg-gray-700 text-white p-1 rounded-md"
          />
        </div>
      )}
      <div className="flex space-x-2">
        <button onClick={() => handlePlaceOrder('buy')} className="flex-1 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
          Buy
        </button>
        <button onClick={() => handlePlaceOrder('sell')} className="flex-1 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
          Sell
        </button>
      </div>
    </div>
  );
};
