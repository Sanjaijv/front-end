import { Search, TrendingUp, BarChart3, Sparkles } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface StockHeaderProps {
  selectedStock: string;
  onStockChange: (stock: string) => void;
}

const popularStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'META', name: 'Meta Platforms' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.' },
  { symbol: 'JPM', name: 'JPMorgan Chase' },
];

export function StockHeader({ selectedStock, onStockChange }: StockHeaderProps) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 border-b border-purple-500/20 shadow-2xl backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 p-3 rounded-2xl">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-white bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  AI Stock Predictor
                </h1>
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
              </div>
              <p className="text-purple-300 text-sm flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Advanced ML-powered price forecasting & analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
              <Select value={selectedStock} onValueChange={onStockChange}>
                <SelectTrigger className="w-[240px] pl-10 bg-slate-800/50 border-purple-500/30 text-white backdrop-blur-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-purple-500/30 text-white">
                  {popularStocks.map((stock) => (
                    <SelectItem 
                      key={stock.symbol} 
                      value={stock.symbol}
                      className="focus:bg-purple-500/20 focus:text-white"
                    >
                      <span className="text-cyan-400">{stock.symbol}</span>
                      <span className="text-slate-400 text-xs ml-2">{stock.name}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
