'use client';

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface BacktestProps {
  onStartDateChange: (date: Date) => void;
}

export const Backtest = ({ onStartDateChange }: BacktestProps) => {
  const [startDate, setStartDate] = useState(new Date());

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setStartDate(date);
      onStartDateChange(date);
    }
  };

  return (
    <div className="bg-gray-800 text-white p-4 rounded-md">
      <h3 className="text-lg font-bold mb-2">Backtesting</h3>
      <div className="flex items-center space-x-2">
        <label htmlFor="startDate">Start Date:</label>
        <DatePicker
          selected={startDate}
          onChange={handleDateChange}
          dateFormat="yyyy-MM-dd"
          className="bg-gray-700 text-white p-1 rounded-md"
        />
      </div>
    </div>
  );
};
