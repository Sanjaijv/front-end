import { TrendingUp, TrendingDown, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';

interface PredictionTableProps {
  stock: string;
  model: string;
}

function generatePredictions(stock: string, model: string) {
  const basePrice = {
    AAPL: 182.45,
    GOOGL: 141.80,
    MSFT: 378.91,
    AMZN: 146.28,
    TSLA: 242.84,
    META: 338.41,
    NVDA: 495.22,
    JPM: 153.67,
  }[stock] || 182.45;

  const modelMultiplier = {
    lstm: 1.02,
    linear: 1.015,
    arima: 1.018,
    prophet: 1.022,
  }[model] || 1.02;

  const predictions = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const trend = (basePrice * Math.pow(modelMultiplier, i)) - basePrice;
    const variance = (Math.random() - 0.5) * 3;
    const predicted = basePrice + trend + variance;
    const change = predicted - basePrice;
    const changePercent = (change / basePrice) * 100;
    
    predictions.push({
      day: days[(date.getDay() + 6) % 7],
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      predicted: predicted.toFixed(2),
      change: change.toFixed(2),
      changePercent: changePercent.toFixed(2),
      confidence: (85 + Math.random() * 10).toFixed(1),
      volume: (Math.random() * 50 + 20).toFixed(1),
    });
  }

  return predictions;
}

export function PredictionTable({ stock, model }: PredictionTableProps) {
  const predictions = generatePredictions(stock, model);

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" />
          7-Day AI Price Predictions
        </h3>
        <Badge className="gap-1 bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0">
          <Calendar className="w-3 h-3" />
          Next Week Forecast
        </Badge>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700 hover:bg-slate-800/50">
              <TableHead className="text-slate-300">Day</TableHead>
              <TableHead className="text-slate-300">Date</TableHead>
              <TableHead className="text-slate-300">Predicted Price</TableHead>
              <TableHead className="text-slate-300">Change</TableHead>
              <TableHead className="text-slate-300">Change %</TableHead>
              <TableHead className="text-slate-300">Est. Volume</TableHead>
              <TableHead className="text-slate-300">Confidence</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {predictions.map((pred, index) => {
              const isPositive = parseFloat(pred.change) >= 0;
              const confidenceValue = parseFloat(pred.confidence);
              const confidenceColor = confidenceValue >= 90 ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                                     confidenceValue >= 85 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                     'bg-orange-500/20 text-orange-400 border-orange-500/30';
              
              return (
                <TableRow 
                  key={index} 
                  className="border-slate-700/50 hover:bg-slate-800/50 transition-colors"
                >
                  <TableCell className="text-slate-300">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isPositive ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
                      {pred.day}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">{pred.date}</TableCell>
                  <TableCell>
                    <span className="text-white bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                      ${pred.predicted}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {isPositive ? '+' : ''}{pred.change}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded ${
                      isPositive 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span className="text-sm">
                        {isPositive ? '+' : ''}{pred.changePercent}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">{pred.volume}M</TableCell>
                  <TableCell>
                    <Badge className={`${confidenceColor} border`}>
                      {pred.confidence}%
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white text-sm mb-1">Overall Trend Analysis</p>
            <p className="text-slate-400 text-xs">
              Based on {model.toUpperCase()} model predictions, {stock} shows a{' '}
              <span className="text-green-400">positive trend</span> with an average confidence of{' '}
              <span className="text-cyan-400">{predictions.reduce((acc, p) => acc + parseFloat(p.confidence), 0) / predictions.length}%</span>
              {' '}over the next 7 days.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
