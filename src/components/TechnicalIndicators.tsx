import { Card } from './ui/card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { Target } from 'lucide-react';
import { Progress } from './ui/progress';

interface TechnicalIndicatorsProps {
  stock: string;
}

const indicatorsData = [
  { indicator: 'RSI', value: 65, fullMark: 100 },
  { indicator: 'MACD', value: 78, fullMark: 100 },
  { indicator: 'Bollinger', value: 82, fullMark: 100 },
  { indicator: 'Stochastic', value: 58, fullMark: 100 },
  { indicator: 'ADX', value: 72, fullMark: 100 },
  { indicator: 'CCI', value: 68, fullMark: 100 },
];

const signals = [
  { name: 'RSI (14)', value: 65.4, signal: 'Neutral', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  { name: 'MACD', value: 2.34, signal: 'Buy', color: 'text-green-400', bg: 'bg-green-500/20' },
  { name: 'Moving Avg (50)', value: 182.5, signal: 'Buy', color: 'text-green-400', bg: 'bg-green-500/20' },
  { name: 'Bollinger Bands', value: 0.82, signal: 'Strong Buy', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
];

export function TechnicalIndicators({ stock }: TechnicalIndicatorsProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <Target className="w-5 h-5 text-orange-400" />
        Technical Indicators
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={indicatorsData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis 
                dataKey="indicator" 
                tick={{ fill: '#94a3b8', fontSize: 12 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]}
                tick={{ fill: '#94a3b8', fontSize: 10 }}
              />
              <Radar 
                name="Strength" 
                dataKey="value" 
                stroke="#f59e0b" 
                fill="#f59e0b" 
                fillOpacity={0.6}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          {signals.map((signal, index) => (
            <div key={index} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300 text-sm">{signal.name}</span>
                <span className={`px-2 py-1 rounded text-xs ${signal.bg} ${signal.color} border border-current/30`}>
                  {signal.signal}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white">{signal.value}</span>
                <Progress 
                  value={typeof signal.value === 'number' && signal.value < 10 ? signal.value * 10 : 75} 
                  className="w-24 h-2"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
