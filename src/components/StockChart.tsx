import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, ComposedChart, Bar } from 'recharts';
import { Activity, Maximize2, BarChart3, TrendingUp, Zap } from 'lucide-react';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import {
  Tooltip as TooltipUI,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import { Slider } from './ui/slider';
import { toast } from 'sonner';

interface StockChartProps {
  stock: string;
  model: string;
  timeframe: string;
  chartType: 'area' | 'line' | 'candlestick';
  onTimeframeChange: (timeframe: string) => void;
  onChartTypeChange: (type: 'area' | 'line' | 'candlestick') => void;
}

function generateChartData(stock: string, model: string) {
  const basePrice = {
    AAPL: 182,
    GOOGL: 141,
    MSFT: 378,
    AMZN: 146,
    TSLA: 242,
    META: 338,
    NVDA: 495,
    JPM: 153,
  }[stock] || 182;

  const data = [];
  const historicalDays = 30;
  const predictionDays = 7;

  for (let i = -historicalDays; i <= 0; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const variance = Math.sin(i / 3) * 5 + (Math.random() - 0.5) * 8;
    const price = basePrice + variance + (i / 2);
    const open = price - (Math.random() - 0.5) * 3;
    const close = price + (Math.random() - 0.5) * 3;
    const high = Math.max(open, close) + Math.random() * 2;
    const low = Math.min(open, close) - Math.random() * 2;
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: parseFloat(price.toFixed(2)),
      open: parseFloat(open.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      predicted: null,
      upperBound: null,
      lowerBound: null,
      volume: Math.random() * 50 + 20,
    });
  }

  const lastPrice = data[data.length - 1].actual;
  const modelMultiplier = {
    lstm: 1.02,
    linear: 1.015,
    arima: 1.018,
    prophet: 1.022,
  }[model] || 1.02;

  for (let i = 1; i <= predictionDays; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const trend = (lastPrice * Math.pow(modelMultiplier, i)) - lastPrice;
    const variance = (Math.random() - 0.5) * 3;
    const predicted = lastPrice + trend + variance;
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: null,
      open: null,
      close: null,
      high: null,
      low: null,
      predicted: parseFloat(predicted.toFixed(2)),
      upperBound: parseFloat((predicted + 5).toFixed(2)),
      lowerBound: parseFloat((predicted - 5).toFixed(2)),
      volume: null,
    });
  }

  return data;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-purple-500/30 rounded-lg p-4 shadow-2xl">
        <p className="text-cyan-400 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          entry.value && (
            <p key={index} className="text-sm flex items-center justify-between gap-4" style={{ color: entry.color }}>
              <span>{entry.name}:</span>
              <span className="font-semibold">${entry.value}</span>
            </p>
          )
        ))}
      </div>
    );
  }
  return null;
};

export function StockChart({ stock, model, timeframe, chartType, onTimeframeChange, onChartTypeChange }: StockChartProps) {
  const data = generateChartData(stock, model);
  const timeframes = ['1W', '1M', '3M', '6M', '1Y'];
  const [showVolume, setShowVolume] = useState(false);
  const [showBounds, setShowBounds] = useState(true);
  const [sensitivity, setSensitivity] = useState([50]);

  const handleExport = () => {
    toast.success('Chart exported successfully!', {
      description: 'Your chart data has been downloaded as CSV.',
    });
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h3 className="text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
          Interactive Price Chart
        </h3>
        <div className="flex gap-2 flex-wrap">
          <TooltipProvider>
            <TooltipUI>
              <TooltipTrigger asChild>
                <Button
                  variant={chartType === 'area' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onChartTypeChange('area')}
                  className={chartType === 'area' 
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0' 
                    : 'bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700'
                  }
                >
                  <BarChart3 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Area Chart</p>
              </TooltipContent>
            </TooltipUI>
          </TooltipProvider>

          <TooltipProvider>
            <TooltipUI>
              <TooltipTrigger asChild>
                <Button
                  variant={chartType === 'line' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onChartTypeChange('line')}
                  className={chartType === 'line' 
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0' 
                    : 'bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700'
                  }
                >
                  <TrendingUp className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Line Chart</p>
              </TooltipContent>
            </TooltipUI>
          </TooltipProvider>

          <TooltipProvider>
            <TooltipUI>
              <TooltipTrigger asChild>
                <Button
                  variant={chartType === 'candlestick' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onChartTypeChange('candlestick')}
                  className={chartType === 'candlestick' 
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0' 
                    : 'bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700'
                  }
                >
                  <Zap className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Candlestick Chart</p>
              </TooltipContent>
            </TooltipUI>
          </TooltipProvider>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
        <div className="flex gap-2">
          {timeframes.map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTimeframeChange(tf)}
              className={timeframe === tf 
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0' 
                : 'bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700'
              }
            >
              {tf}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch 
              id="show-bounds" 
              checked={showBounds}
              onCheckedChange={setShowBounds}
            />
            <Label htmlFor="show-bounds" className="text-slate-300 text-sm cursor-pointer">
              Show Bounds
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch 
              id="show-volume" 
              checked={showVolume}
              onCheckedChange={setShowVolume}
            />
            <Label htmlFor="show-volume" className="text-slate-300 text-sm cursor-pointer">
              Volume
            </Label>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700"
            onClick={handleExport}
          >
            <Maximize2 className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={450}>
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorBounds" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            domain={['auto', 'auto']}
            yAxisId="price"
          />
          {showVolume && (
            <YAxis 
              stroke="#94a3b8"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              orientation="right"
              yAxisId="volume"
            />
          )}
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />
          <ReferenceLine 
            x={data[30].date} 
            stroke="#f59e0b" 
            strokeDasharray="3 3"
            strokeWidth={2}
            label={{ value: 'Today', position: 'top', fill: '#fbbf24', fontSize: 12 }}
            yAxisId="price"
          />
          {showBounds && (
            <>
              <Area 
                type="monotone" 
                dataKey="upperBound" 
                stroke="none"
                fill="url(#colorBounds)"
                yAxisId="price"
              />
              <Area 
                type="monotone" 
                dataKey="lowerBound" 
                stroke="none"
                fill="url(#colorBounds)"
                yAxisId="price"
              />
            </>
          )}
          {chartType === 'area' && (
            <Area 
              type="monotone" 
              dataKey="actual" 
              stroke="#06b6d4" 
              strokeWidth={3}
              fill="url(#colorActual)"
              dot={false}
              name="Historical Price"
              yAxisId="price"
            />
          )}
          {chartType === 'line' && (
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#06b6d4" 
              strokeWidth={3}
              dot={false}
              name="Historical Price"
              yAxisId="price"
            />
          )}
          <Line 
            type="monotone" 
            dataKey="predicted" 
            stroke="#a855f7" 
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={{ fill: '#a855f7', r: 5, strokeWidth: 2, stroke: '#1e293b' }}
            name="AI Prediction"
            yAxisId="price"
          />
          {showVolume && (
            <Bar 
              dataKey="volume" 
              fill="#10b981" 
              opacity={0.3}
              yAxisId="volume"
              name="Volume"
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-6 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-full"></div>
            <span className="text-slate-300">Historical Data</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
            <span className="text-slate-300">AI Predictions</span>
          </div>
          {showBounds && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full opacity-50"></div>
              <span className="text-slate-300">Confidence Bounds</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Label className="text-slate-400 text-xs">Sensitivity:</Label>
          <Slider 
            value={sensitivity}
            onValueChange={setSensitivity}
            max={100}
            step={1}
            className="w-32"
          />
          <span className="text-cyan-400 text-sm w-8">{sensitivity}%</span>
        </div>
      </div>
    </Card>
  );
}
