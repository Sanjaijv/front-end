import { useState } from 'react';
import { StockHeader } from './components/StockHeader';
import { StockChart } from './components/StockChart';
import { ModelSelector } from './components/ModelSelector';
import { MetricsPanel } from './components/MetricsPanel';
import { PredictionTable } from './components/PredictionTable';
import { StockInfo } from './components/StockInfo';
import { VolumeChart } from './components/VolumeChart';
import { ComparisonChart } from './components/ComparisonChart';
import { TechnicalIndicators } from './components/TechnicalIndicators';
import { ModelComparison } from './components/ModelComparison';
import { ConfidenceChart } from './components/ConfidenceChart';
import { InsightsPanel } from './components/InsightsPanel';
import { Watchlist } from './components/Watchlist';
import { NewsPanel } from './components/NewsPanel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [selectedModel, setSelectedModel] = useState('lstm');
  const [timeframe, setTimeframe] = useState('1M');
  const [chartType, setChartType] = useState<'area' | 'line' | 'candlestick'>('area');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzhhOGE4YSIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
      
      <div className="relative z-10">
        <StockHeader 
          selectedStock={selectedStock}
          onStockChange={setSelectedStock}
        />
        
        <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="lg:col-span-3">
              <StockInfo stock={selectedStock} />
            </div>
            <div>
              <Watchlist 
                selectedStock={selectedStock}
                onStockChange={setSelectedStock}
              />
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-slate-800/50 border border-slate-700/50 p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="technicals" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                Technicals
              </TabsTrigger>
              <TabsTrigger value="predictions" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                AI Predictions
              </TabsTrigger>
              <TabsTrigger value="comparison" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                Comparison
              </TabsTrigger>
              <TabsTrigger value="news" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-purple-500 data-[state=active]:text-white">
                News & Insights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <StockChart 
                    stock={selectedStock}
                    model={selectedModel}
                    timeframe={timeframe}
                    chartType={chartType}
                    onTimeframeChange={setTimeframe}
                    onChartTypeChange={setChartType}
                  />
                </div>
                <div className="space-y-6">
                  <ModelSelector 
                    selectedModel={selectedModel}
                    onModelChange={setSelectedModel}
                  />
                  <InsightsPanel stock={selectedStock} model={selectedModel} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <VolumeChart stock={selectedStock} />
                <div className="space-y-6">
                  <MetricsPanel model={selectedModel} />
                  <ConfidenceChart model={selectedModel} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="technicals" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TechnicalIndicators stock={selectedStock} />
                <ModelComparison stock={selectedStock} />
              </div>
              <VolumeChart stock={selectedStock} />
            </TabsContent>

            <TabsContent value="predictions" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <StockChart 
                    stock={selectedStock}
                    model={selectedModel}
                    timeframe={timeframe}
                    chartType={chartType}
                    onTimeframeChange={setTimeframe}
                    onChartTypeChange={setChartType}
                  />
                </div>
                <div className="space-y-6">
                  <ModelSelector 
                    selectedModel={selectedModel}
                    onModelChange={setSelectedModel}
                  />
                  <MetricsPanel model={selectedModel} />
                </div>
              </div>
              <PredictionTable 
                stock={selectedStock}
                model={selectedModel}
              />
            </TabsContent>

            <TabsContent value="comparison" className="space-y-6">
              <ComparisonChart stock={selectedStock} model={selectedModel} />
              <ModelComparison stock={selectedStock} />
            </TabsContent>

            <TabsContent value="news" className="space-y-6">
              <NewsPanel stock={selectedStock} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
