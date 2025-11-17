import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GitCompare } from 'lucide-react';

interface ComparisonChartProps {
  stock: string;
  model: string;
}

function generateComparisonData() {
  const data = [];
  for (let i = 0; i <= 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() - 30 + i);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sp500: 100 + Math.sin(i / 5) * 5 + i * 0.3 + (Math.random() - 0.5) * 2,
      nasdaq: 100 + Math.sin(i / 4) * 6 + i * 0.4 + (Math.random() - 0.5) * 2.5,
      stock: 100 + Math.sin(i / 3) * 7 + i * 0.5 + (Math.random() - 0.5) * 3,
    });
  }
  return data;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-purple-500/30 rounded-lg p-3 shadow-2xl">
        <p className="text-cyan-400 text-sm mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toFixed(2)}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function ComparisonChart({ stock, model }: ComparisonChartProps) {
  const data = generateComparisonData();

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <GitCompare className="w-5 h-5 text-pink-400" />
        Market Comparison (Normalized %)
      </h3>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="stock" 
            stroke="#06b6d4" 
            strokeWidth={3}
            dot={false}
            name={stock}
          />
          <Line 
            type="monotone" 
            dataKey="sp500" 
            stroke="#10b981" 
            strokeWidth={2}
            dot={false}
            name="S&P 500"
          />
          <Line 
            type="monotone" 
            dataKey="nasdaq" 
            stroke="#a855f7" 
            strokeWidth={2}
            dot={false}
            name="NASDAQ"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
