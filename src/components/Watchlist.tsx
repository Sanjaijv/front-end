import { Card } from './ui/card';
import { Star, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from './ui/hover-card';

interface WatchlistProps {
  selectedStock: string;
  onStockChange: (stock: string) => void;
}

const watchlistData = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 182.45, change: 1.3, favorite: true },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: -0.84, favorite: true },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 1.22, favorite: false },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84, change: -1.39, favorite: true },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 495.22, change: 1.83, favorite: false },
];

export function Watchlist({ selectedStock, onStockChange }: WatchlistProps) {
  const handleAddToWatchlist = () => {
    toast.success('Added to watchlist!', {
      description: 'Stock has been added to your watchlist.',
    });
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          Watchlist
        </h3>
        <Button 
          size="sm" 
          variant="outline"
          className="bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700"
          onClick={handleAddToWatchlist}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="h-[400px]">
        <div className="space-y-2">
          {watchlistData.map((stock) => {
            const isPositive = stock.change >= 0;
            const isSelected = selectedStock === stock.symbol;
            
            return (
              <HoverCard key={stock.symbol}>
                <HoverCardTrigger asChild>
                  <div
                    onClick={() => onStockChange(stock.symbol)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30' 
                        : 'bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {stock.favorite && (
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        )}
                        <span className="text-cyan-400">{stock.symbol}</span>
                      </div>
                      <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {isPositive ? '+' : ''}{stock.change}%
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-xs">{stock.name}</span>
                      <span className="text-white">${stock.price}</span>
                    </div>
                  </div>
                </HoverCardTrigger>
                <HoverCardContent className="w-80 bg-slate-800 border-purple-500/30">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white">{stock.symbol}</h4>
                      <span className="text-slate-400 text-sm">{stock.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Current Price</span>
                      <span className="text-white text-xl">${stock.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Change</span>
                      <span className={isPositive ? 'text-green-400' : 'text-red-400'}>
                        {isPositive ? '+' : ''}{stock.change}%
                      </span>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            );
          })}
        </div>
      </ScrollArea>
    </Card>
  );
}
