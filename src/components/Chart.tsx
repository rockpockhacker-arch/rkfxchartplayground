'use client';

import { createChart, ColorType, ISeriesApi, MouseEventHandler } from 'lightweight-charts';
import { useEffect, useRef, useState } from 'react';
import { RSI, BollingerBands } from 'technicalindicators';

interface Trade {
  type: 'market' | 'limit';
  price?: number;
  side: 'buy' | 'sell';
  entryPrice?: number;
  exitPrice?: number;
  profit?: number;
}

interface ChartProps {
  symbol: string;
  isDrawing: boolean;
  indicator: string | null;
  startDate: Date;
  trades: Trade[];
  setTrades: (trades: Trade[]) => void;
}

export const Chart = ({ symbol, isDrawing, indicator, startDate, trades, setTrades }: ChartProps) => {
	const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		if (!chartContainerRef.current) {
			return;
		}

		const handleResize = () => {
			if (chartContainerRef.current && chartRef.current) {
				chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth });
			}
		};

		chartRef.current = createChart(chartContainerRef.current, {
			layout: {
				background: { type: ColorType.Solid, color: '#253248' },
				textColor: 'rgba(255, 255, 255, 0.9)',
			},
			grid: {
				vertLines: {
					color: '#334158',
				},
				horzLines: {
					color: '#334158',
				},
			},
			crosshair: {
				mode: 1,
			},
			rightPriceScale: {
				borderColor: '#485c7b',
			},
			timeScale: {
				borderColor: '#485c7b',
			},
		});

		candleSeriesRef.current = chartRef.current.addCandlestickSeries({
			upColor: '#4bffb5',
			downColor: '#ff4976',
			borderDownColor: '#ff4976',
			borderUpColor: '#4bffb5',
			wickDownColor: '#838ca1',
			wickUpColor: '#838ca1',
		});

		fetch(`/api/data?instrument=${symbol}&startDate=${startDate.toISOString().split('T')[0]}`)
			.then(res => res.json())
			.then(data => {
				const candleData = data.map((d: any) => ({
					time: d.timestamp / 1000,
					open: d.open,
					high: d.high,
					low: d.low,
					close: d.close,
				}));
        const initialData = candleData.slice(0, 100);
        candleSeriesRef.current?.setData(initialData);
				setChartData(candleData);
        setCurrentIndex(100);
			});

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			chartRef.current.remove();
		};
	}, [symbol, startDate]);

  useEffect(() => {
    if (chartData.length === 0 || currentIndex >= chartData.length) {
      return;
    }

    const interval = setInterval(() => {
      const currentCandle = chartData[currentIndex];
      if (candleSeriesRef.current && currentCandle) {
        candleSeriesRef.current.update(currentCandle);

        const newTrades = trades.map(trade => {
          if (trade.entryPrice) {
            // Position is open, look for exit
            const pnl = (currentCandle.close - trade.entryPrice) * (trade.side === 'buy' ? 1 : -1);
            return { ...trade, exitPrice: currentCandle.close, profit: pnl };
          } else {
            // Position is not open, look for entry
            if (trade.type === 'market') {
              return { ...trade, entryPrice: currentCandle.close };
            } else if (trade.type === 'limit' && trade.price) {
              if (
                (trade.side === 'buy' && currentCandle.low <= trade.price) ||
                (trade.side === 'sell' && currentCandle.high >= trade.price)
              ) {
                return { ...trade, entryPrice: trade.price };
              }
            }
          }
          return trade;
        });

        setTrades(newTrades);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }
    }, 100); // Speed up for backtesting

    return () => clearInterval(interval);
  }, [chartData, currentIndex, trades, setTrades]);

  useEffect(() => {
    if (!isDrawing || !chartRef.current || !candleSeriesRef.current) {
      return;
    }

    let lineStart: { time: any; price: any } | null = null;

    const clickHandler: MouseEventHandler = (param: any) => {
      if (!param.point) {
        return;
      }

      const price = candleSeriesRef.current?.coordinateToPrice(param.point.y);
      const time = chartRef.current.timeScale().coordinateToTime(param.point.x);

      if (!lineStart) {
        lineStart = { time, price };
      } else {
        candleSeriesRef.current?.createPriceLine({
          price: lineStart.price,
          color: 'blue',
          lineWidth: 2,
          lineStyle: 2,
          axisLabelVisible: true,
          title: 'S/R',
        });
        lineStart = null;
      }
    };

    chartRef.current.subscribeClick(clickHandler);

    return () => {
      chartRef.current.unsubscribeClick(clickHandler);
    };
  }, [isDrawing]);

  useEffect(() => {
    if (!indicator || !chartRef.current || chartData.length === 0) {
      return;
    }

    if (indicator === 'RSI') {
      const rsi = new RSI({ period: 14, values: chartData.map(d => d.close) });
      const rsiData = rsi.getResult().map((val: number, index: number) => ({
        time: chartData[index + 13].time,
        value: val,
      }));
      const rsiSeries = chartRef.current.addLineSeries({
        color: '#FFD700',
        lineWidth: 2,
        priceScaleId: 'left',
      });
      rsiSeries.setData(rsiData);
    }

    if (indicator === 'Bollinger Bands') {
      const bb = new BollingerBands({ period: 20, stdDev: 2, values: chartData.map(d => d.close) });
      const bbData = bb.getResult().map((val: any, index: number) => ({
        time: chartData[index + 19].time,
        value: val.middle,
        upper: val.upper,
        lower: val.lower,
      }));

      const bbMiddleSeries = chartRef.current.addLineSeries({
        color: '#FFD700',
        lineWidth: 1,
      });
      bbMiddleSeries.setData(bbData.map(d => ({ time: d.time, value: d.value })));

      const bbUpperSeries = chartRef.current.addLineSeries({
        color: '#FFD700',
        lineWidth: 1,
      });
      bbUpperSeries.setData(bbData.map(d => ({ time: d.time, value: d.upper })));

      const bbLowerSeries = chartRef.current.addLineSeries({
        color: '#FFD700',
        lineWidth: 1,
      });
      bbLowerSeries.setData(bbData.map(d => ({ time: d.time, value: d.lower })));
    }
  }, [indicator, chartData]);


	return <div ref={chartContainerRef} className="w-full h-full" />;
};
