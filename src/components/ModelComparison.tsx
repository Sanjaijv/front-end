import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Layers } from 'lucide-react';

interface ModelComparisonProps {
  stock: string;
}

const data = [
  { model: 'LSTM', accuracy: 94.2, color: '#06b6d4' },
  { model: 'Prophet', accuracy: 91.7, color: '#f59e0b' },
  { model: 'ARIMA', accuracy: 85.3, color: '#a855f7' },
  { model: 'Linear', accuracy: 78.5, color: '#10b981' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-purple-500/30 rounded-lg p-3 shadow-2xl">
        <p className="text-white text-sm mb-1">{payload[0].payload.model}</p>
        <p className="text-cyan-400 text-sm">Accuracy: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export function ModelComparison({ stock }: ModelComparisonProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <Layers className="w-5 h-5 text-purple-400" />
        Model Accuracy
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis 
            type="number"
            stroke="#94a3b8"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            domain={[0, 100]}
          />
          <YAxis 
            type="category"
            dataKey="model" 
            stroke="#94a3b8"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="accuracy" radius={[0, 8, 8, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-2">
        {data.map((model, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: model.color }}></div>
              <span className="text-slate-300">{model.model}</span>
            </div>
            <span className="text-white">{model.accuracy}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
