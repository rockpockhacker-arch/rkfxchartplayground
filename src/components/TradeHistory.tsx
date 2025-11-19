'use client';

interface Trade {
  type: 'market' | 'limit';
  price?: number;
  side: 'buy' | 'sell';
  entryPrice?: number;
  exitPrice?: number;
  profit?: number;
}

interface TradeHistoryProps {
  trades: Trade[];
}

export const TradeHistory = ({ trades }: TradeHistoryProps) => {
  return (
    <div className="w-full">
      <table className="w-full text-left text-white">
        <thead>
          <tr>
            <th className="p-2">Type</th>
            <th className="p-2">Side</th>
            <th className="p-2">Entry Price</th>
            <th className="p-2">Exit Price</th>
            <th className="p-2">Profit/Loss</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade, index) => (
            <tr key={index} className="border-t border-gray-700">
              <td className="p-2">{trade.type}</td>
              <td className="p-2">{trade.side}</td>
              <td className="p-2">{trade.entryPrice?.toFixed(5) || '-'}</td>
              <td className="p-2">{trade.exitPrice?.toFixed(5) || '-'}</td>
              <td className={`p-2 ${trade.profit && trade.profit > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {trade.profit?.toFixed(2) || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
