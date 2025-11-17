import { Card } from './ui/card';
import { Newspaper, TrendingUp, DollarSign, Users, ExternalLink } from 'lucide-react';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Button } from './ui/button';

interface NewsPanelProps {
  stock: string;
}

const newsData = [
  {
    title: 'Apple Announces New AI-Powered Features for iPhone',
    source: 'TechCrunch',
    time: '2 hours ago',
    sentiment: 'positive',
    category: 'Product Launch',
    impact: 'High',
    icon: TrendingUp,
  },
  {
    title: 'Q4 Earnings Beat Expectations by 15%',
    source: 'Bloomberg',
    time: '5 hours ago',
    sentiment: 'positive',
    category: 'Earnings',
    impact: 'High',
    icon: DollarSign,
  },
  {
    title: 'New Partnership with Major Tech Company Announced',
    source: 'Reuters',
    time: '1 day ago',
    sentiment: 'positive',
    category: 'Partnership',
    impact: 'Medium',
    icon: Users,
  },
  {
    title: 'Analyst Upgrades Price Target to $200',
    source: 'CNBC',
    time: '1 day ago',
    sentiment: 'positive',
    category: 'Analyst Rating',
    impact: 'Medium',
    icon: TrendingUp,
  },
  {
    title: 'Supply Chain Concerns Emerge in Asia',
    source: 'Wall Street Journal',
    time: '2 days ago',
    sentiment: 'negative',
    category: 'Supply Chain',
    impact: 'Low',
    icon: TrendingUp,
  },
];

const socialSentiment = [
  { platform: 'Twitter', sentiment: 85, posts: '45K' },
  { platform: 'Reddit', sentiment: 78, posts: '12K' },
  { platform: 'StockTwits', sentiment: 92, posts: '8K' },
];

export function NewsPanel({ stock }: NewsPanelProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-cyan-400" />
              Latest News & Events
            </h3>
            <Button 
              size="sm"
              variant="outline"
              className="bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-slate-700"
            >
              View All
            </Button>
          </div>

          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {newsData.map((news, index) => {
                const Icon = news.icon;
                const isPositive = news.sentiment === 'positive';
                
                return (
                  <div key={index}>
                    <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-purple-500/30 transition-all cursor-pointer group">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${
                              isPositive 
                                ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                                : 'bg-red-500/20 text-red-400 border-red-500/30'
                            }`}>
                              {news.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs text-slate-400 border-slate-600">
                              Impact: {news.impact}
                            </Badge>
                          </div>
                          <h4 className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
                            {news.title}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-slate-400">
                            <span>{news.source}</span>
                            <span>•</span>
                            <span>{news.time}</span>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${
                          isPositive 
                            ? 'bg-gradient-to-br from-green-500 to-emerald-500' 
                            : 'bg-gradient-to-br from-red-500 to-rose-500'
                        }`}>
                          <Icon className="w-3 h-3 text-white" />
                        </div>
                        <span className={`text-xs ${
                          isPositive ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {isPositive ? 'Bullish' : 'Bearish'} Signal
                        </span>
                      </div>
                    </div>
                    {index < newsData.length - 1 && <Separator className="my-4 bg-slate-700/50" />}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
          <h3 className="text-white mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-400" />
            Social Sentiment
          </h3>

          <div className="space-y-4">
            {socialSentiment.map((platform, index) => (
              <div key={index} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white">{platform.platform}</span>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    {platform.posts} posts
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all"
                      style={{ width: `${platform.sentiment}%` }}
                    />
                  </div>
                  <span className="text-green-400 text-sm w-12">{platform.sentiment}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
          <h3 className="text-white mb-4">Key Events</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2"></div>
              <div>
                <p className="text-white text-sm">Earnings Call</p>
                <p className="text-slate-400 text-xs">Nov 20, 2025</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
              <div>
                <p className="text-white text-sm">Product Launch</p>
                <p className="text-slate-400 text-xs">Dec 5, 2025</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div>
                <p className="text-white text-sm">Dividend Date</p>
                <p className="text-slate-400 text-xs">Dec 15, 2025</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
