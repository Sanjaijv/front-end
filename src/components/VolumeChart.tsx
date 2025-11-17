import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3 } from 'lucide-react';

interface VolumeChartProps {
  stock: string;
}

function generateVolumeData(stock: string) {
  const data = [];
  for (let i = -14; i <= 0; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const volume = 20000000 + Math.random() * 30000000;
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      volume: Math.round(volume / 1000000),
    });
  }
  return data;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-purple-500/30 rounded-lg p-3 shadow-2xl">
        <p className="text-cyan-400 text-sm mb-1">{label}</p>
        <p className="text-white text-sm">{payload[0].value}M shares</p>
      </div>
    );
  }
  return null;
};

export function VolumeChart({ stock }: VolumeChartProps) {
  const data = generateVolumeData(stock);

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-green-400" />
        Trading Volume Analysis
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#059669" stopOpacity={0.3}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            label={{ value: 'Volume (M)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="volume" 
            fill="url(#volumeGradient)" 
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
