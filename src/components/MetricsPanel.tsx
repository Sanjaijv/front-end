import { Activity, Target, TrendingUp, Zap, Award, CheckCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';

interface MetricsPanelProps {
  model: string;
}

const modelMetrics: Record<string, any> = {
  lstm: {
    accuracy: 94.2,
    mae: 2.34,
    rmse: 3.12,
    r2: 0.89,
    precision: 92.5,
    recall: 93.1,
  },
  linear: {
    accuracy: 78.5,
    mae: 5.67,
    rmse: 7.23,
    r2: 0.71,
    precision: 76.2,
    recall: 77.8,
  },
  arima: {
    accuracy: 85.3,
    mae: 3.89,
    rmse: 4.91,
    r2: 0.81,
    precision: 84.1,
    recall: 85.7,
  },
  prophet: {
    accuracy: 91.7,
    mae: 2.78,
    rmse: 3.45,
    r2: 0.86,
    precision: 90.3,
    recall: 91.2,
  },
};

export function MetricsPanel({ model }: MetricsPanelProps) {
  const metrics = modelMetrics[model] || modelMetrics.lstm;

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <Award className="w-5 h-5 text-yellow-400" />
        Model Performance
      </h3>
      
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-slate-300">Accuracy</span>
            </div>
            <span className="text-white text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {metrics.accuracy}%
            </span>
          </div>
          <Progress value={metrics.accuracy} className="h-3 bg-slate-700" />
        </div>

        <div className="pt-4 border-t border-purple-500/20 space-y-4">
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-3 rounded-lg border border-green-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-300">MAE</span>
              </div>
              <span className="text-white">{metrics.mae}</span>
            </div>
            <Progress value={100 - (metrics.mae * 10)} className="h-2 bg-slate-700" />
          </div>

          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-3 rounded-lg border border-purple-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300">RMSE</span>
              </div>
              <span className="text-white">{metrics.rmse}</span>
            </div>
            <Progress value={100 - (metrics.rmse * 10)} className="h-2 bg-slate-700" />
          </div>

          <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 p-3 rounded-lg border border-orange-500/20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-400" />
                <span className="text-sm text-orange-300">R² Score</span>
              </div>
              <span className="text-white">{metrics.r2}</span>
            </div>
            <Progress value={metrics.r2 * 100} className="h-2 bg-slate-700" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-slate-400">Precision</span>
              </div>
              <span className="text-white">{metrics.precision}%</span>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-slate-400">Recall</span>
              </div>
              <span className="text-white">{metrics.recall}%</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
