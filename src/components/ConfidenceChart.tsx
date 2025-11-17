import { Card } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Shield } from 'lucide-react';

interface ConfidenceChartProps {
  model: string;
}

const data = [
  { name: 'High Confidence', value: 68, color: '#10b981' },
  { name: 'Medium Confidence', value: 24, color: '#f59e0b' },
  { name: 'Low Confidence', value: 8, color: '#ef4444' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-purple-500/30 rounded-lg p-3 shadow-2xl">
        <p className="text-white text-sm mb-1">{payload[0].name}</p>
        <p className="text-cyan-400 text-sm">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export function ConfidenceChart({ model }: ConfidenceChartProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-4 flex items-center gap-2">
        <Shield className="w-5 h-5 text-emerald-400" />
        Prediction Confidence
      </h3>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-slate-300">{item.name}</span>
            </div>
            <span className="text-white">{item.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
