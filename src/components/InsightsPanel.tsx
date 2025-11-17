import { Card } from './ui/card';
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

interface InsightsPanelProps {
  stock: string;
  model: string;
}

const insights = [
  {
    type: 'bullish',
    title: 'Strong Upward Trend Detected',
    description: 'AI models indicate a 94% confidence in continued growth over the next 7 days.',
    icon: TrendingUp,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
  },
  {
    type: 'info',
    title: 'High Trading Volume',
    description: 'Volume is 23% above average, suggesting increased market interest.',
    icon: Lightbulb,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
  },
  {
    type: 'warning',
    title: 'Resistance Level at $185',
    description: 'Technical analysis shows strong resistance. Consider taking profits.',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
  },
];

const recommendations = [
  { action: 'Buy', confidence: 85, reason: 'Strong momentum and positive indicators' },
  { action: 'Hold', confidence: 12, reason: 'Wait for consolidation' },
  { action: 'Sell', confidence: 3, reason: 'Take profits at resistance' },
];

export function InsightsPanel({ stock, model }: InsightsPanelProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-purple-500/20 backdrop-blur-xl shadow-2xl">
      <h3 className="text-white mb-4 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-yellow-400" />
        AI Insights
      </h3>

      <Accordion type="single" collapsible className="space-y-2">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className={`${insight.bg} border ${insight.border} rounded-lg px-4`}
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${insight.color}`} />
                  <span className="text-white text-sm">{insight.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-slate-400 text-sm mt-2">{insight.description}</p>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <div className="mt-6 pt-6 border-t border-purple-500/20">
        <h4 className="text-white text-sm mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          AI Recommendation
        </h4>
        <div className="space-y-2">
          {recommendations.map((rec, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge 
                  className={
                    rec.action === 'Buy' 
                      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                      : rec.action === 'Hold'
                      ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      : 'bg-red-500/20 text-red-400 border-red-500/30'
                  }
                >
                  {rec.action}
                </Badge>
                <span className="text-slate-400 text-xs">{rec.reason}</span>
              </div>
              <span className="text-white text-sm">{rec.confidence}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
