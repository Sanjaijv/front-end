import { Brain, Network, TrendingUp, Zap } from 'lucide-react';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

const models = [
  {
    id: 'lstm',
    name: 'LSTM Neural Network',
    description: 'Deep learning for time series',
    icon: Network,
    gradient: 'from-blue-500 to-cyan-500',
    bg: 'from-blue-500/10 to-cyan-500/10',
    border: 'border-blue-500/30',
  },
  {
    id: 'linear',
    name: 'Linear Regression',
    description: 'Statistical approach',
    icon: TrendingUp,
    gradient: 'from-green-500 to-emerald-500',
    bg: 'from-green-500/10 to-emerald-500/10',
    border: 'border-green-500/30',
  },
  {
    id: 'arima',
    name: 'ARIMA',
    description: 'Autoregressive model',
    icon: Brain,
    gradient: 'from-purple-500 to-pink-500',
    bg: 'from-purple-500/10 to-pink-500/10',
    border: 'border-purple-500/30',
  },
  {
    id: 'prophet',
    name: 'Prophet',
    description: 'Meta\'s forecasting model',
    icon: Zap,
    gradient: 'from-orange-500 to-yellow-500',
    bg: 'from-orange-500/10 to-yellow-500/10',
    border: 'border-orange-500/30',
  },
];

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-4 flex items-center gap-2">
        <Brain className="w-5 h-5 text-purple-400" />
        AI Model Selection
      </h3>
      <RadioGroup value={selectedModel} onValueChange={onModelChange} className="space-y-3">
        {models.map((model) => {
          const Icon = model.icon;
          const isSelected = selectedModel === model.id;
          
          return (
            <div
              key={model.id}
              className={`flex items-start space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer bg-gradient-to-br ${
                isSelected 
                  ? `${model.bg} ${model.border} shadow-lg` 
                  : 'border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50'
              }`}
              onClick={() => onModelChange(model.id)}
            >
              <RadioGroupItem value={model.id} id={model.id} className="mt-1" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`p-1.5 rounded-lg bg-gradient-to-br ${model.gradient}`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <Label htmlFor={model.id} className="cursor-pointer text-white">
                    {model.name}
                  </Label>
                </div>
                <p className="text-xs text-slate-400">{model.description}</p>
              </div>
            </div>
          );
        })}
      </RadioGroup>
    </Card>
  );
}
