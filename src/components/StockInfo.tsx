import { TrendingUp, TrendingDown, DollarSign, Activity, Clock, Globe, MoreHorizontal } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface StockInfoProps {
  stock: string;
}

const stockData: Record<string, any> = {
  AAPL: { name: 'Apple Inc.', price: 182.45, change: 2.34, changePercent: 1.3, volume: '52.4M', marketCap: '2.85T', high: 184.20, low: 179.80, open: 180.50, sector: 'Technology' },
  GOOGL: { name: 'Alphabet Inc.', price: 141.80, change: -1.20, changePercent: -0.84, volume: '28.1M', marketCap: '1.78T', high: 143.50, low: 140.90, open: 142.80, sector: 'Technology' },
  MSFT: { name: 'Microsoft Corp.', price: 378.91, change: 4.56, changePercent: 1.22, volume: '32.5M', marketCap: '2.81T', high: 380.40, low: 375.20, open: 376.50, sector: 'Technology' },
  AMZN: { name: 'Amazon.com Inc.', price: 146.28, change: 1.89, changePercent: 1.31, volume: '45.2M', marketCap: '1.52T', high: 147.80, low: 144.50, open: 145.00, sector: 'Consumer' },
  TSLA: { name: 'Tesla Inc.', price: 242.84, change: -3.42, changePercent: -1.39, volume: '98.4M', marketCap: '771B', high: 248.20, low: 241.50, open: 246.30, sector: 'Automotive' },
  META: { name: 'Meta Platforms', price: 338.41, change: 5.23, changePercent: 1.57, volume: '18.9M', marketCap: '858B', high: 341.20, low: 335.80, open: 336.50, sector: 'Technology' },
  NVDA: { name: 'NVIDIA Corp.', price: 495.22, change: 8.91, changePercent: 1.83, volume: '54.3M', marketCap: '1.22T', high: 498.50, low: 490.40, open: 492.80, sector: 'Technology' },
  JPM: { name: 'JPMorgan Chase', price: 153.67, change: 0.89, changePercent: 0.58, volume: '12.7M', marketCap: '442B', high: 154.90, low: 152.40, open: 153.20, sector: 'Financial' },
};

export function StockInfo({ stock }: StockInfoProps) {
  const data = stockData[stock] || stockData.AAPL;
  const isPositive = data.change >= 0;

  const handleAddAlert = () => {
    toast.success('Price alert created!', {
      description: `You'll be notified when ${stock} reaches your target price.`,
    });
  };

  const handleShare = () => {
    toast.success('Link copied!', {
      description: 'Stock analysis link copied to clipboard.',
    });
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      
      <div className="relative">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-cyan-400 text-3xl animate-pulse">{stock}</span>
              <span className="text-slate-400 text-lg">{data.name}</span>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                {data.sector}
              </Badge>
              <div className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 ${
                isPositive 
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400' 
                  : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/30 text-red-400'
              }`}>
                <Clock className="w-3 h-3 animate-pulse" />
                Market Open
              </div>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-white text-6xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                ${data.price}
              </span>
              <div className={`flex items-center gap-2 text-2xl ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <TrendingUp className="w-7 h-7" /> : <TrendingDown className="w-7 h-7" />}
                <span>{isPositive ? '+' : ''}{data.change}</span>
                <span className="text-lg">({isPositive ? '+' : ''}{data.changePercent}%)</span>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-slate-700/50 text-slate-300 border-slate-600">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-slate-800 border-purple-500/30">
              <DropdownMenuItem onClick={handleAddAlert} className="text-slate-300 focus:bg-purple-500/20 focus:text-white">
                Add Price Alert
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleShare} className="text-slate-300 focus:bg-purple-500/20 focus:text-white">
                Share Analysis
              </DropdownMenuItem>
              <DropdownMenuItem className="text-slate-300 focus:bg-purple-500/20 focus:text-white">
                Export Data
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-purple-500/20">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-4 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <p className="text-blue-300 text-xs">Volume</p>
            </div>
            <p className="text-white text-xl">{data.volume}</p>
            <p className="text-blue-400 text-xs mt-1">+15% avg</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-4 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <p className="text-purple-300 text-xs">Market Cap</p>
            </div>
            <p className="text-white text-xl">{data.marketCap}</p>
            <p className="text-purple-400 text-xs mt-1">Rank #2</p>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 p-4 rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-emerald-500 to-green-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <p className="text-emerald-300 text-xs">Exchange</p>
            </div>
            <p className="text-white text-xl">NASDAQ</p>
            <p className="text-emerald-400 text-xs mt-1">NYSE</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-cyan-500/30 transition-all">
            <p className="text-slate-400 text-xs mb-1">Open</p>
            <p className="text-white text-lg">${data.open}</p>
          </div>
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-green-500/30 transition-all">
            <p className="text-slate-400 text-xs mb-1">Day High</p>
            <p className="text-green-400 text-lg">${data.high}</p>
          </div>
          <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-red-500/30 transition-all">
            <p className="text-slate-400 text-xs mb-1">Day Low</p>
            <p className="text-red-400 text-lg">${data.low}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
