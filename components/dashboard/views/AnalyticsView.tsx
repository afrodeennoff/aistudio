
import React from 'react';
import { StatisticsWidget } from '../../widgets/AdvancedStats';
import { BenchmarkWidget } from '../../widgets/BenchmarkWidget';
import { 
    PnlChart, WeekdayPnlChart, TimeOfDayChart, TimeInPositionChart, 
    EquityChart, PnlBySideChart, TickDistribution, CommissionsPnl, 
    TradeDistribution, DailyTickTarget, TimeRangePerformance 
} from '../../widgets/AdvancedCharts';

const AnalyticsView = () => {
  return (
    <div className="h-full overflow-y-auto p-6 custom-scrollbar bg-[#020202]">
       <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div>
             <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_#2dd4bf]"></span>
                <span className="text-[10px] font-bold text-teal-500 uppercase tracking-[0.3em]">Deep Audit Engine</span>
             </div>
             <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Advanced Analytics</h2>
             <p className="text-sm text-zinc-500 font-light max-w-lg">
                Multi-dimensional performance decomposition and behavioral peer-benchmarking. 
                Identify alpha leakages using institutional-grade metrics.
             </p>
          </div>
          <div className="flex items-center gap-4 bg-zinc-900/40 p-1.5 rounded-xl border border-white/5">
             <div className="flex flex-col px-4 border-r border-white/5">
                <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Global Rank</span>
                <span className="text-sm font-mono font-bold text-white">#412</span>
             </div>
             <div className="flex flex-col px-4">
                <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Percentile</span>
                <span className="text-sm font-mono font-bold text-teal-400">Top 4.8%</span>
             </div>
          </div>
       </div>

       {/* Top Row: Engine Stats & Benchmarking */}
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-5">
             <StatisticsWidget />
          </div>
          <div className="lg:col-span-7">
             <BenchmarkWidget />
          </div>
       </div>

       {/* Primary Charts Row */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="h-[400px]"><PnlChart /></div>
          <div className="h-[400px]"><EquityChart /></div>
       </div>

       {/* Tertiary Stats Row */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1 h-[320px]"><DailyTickTarget /></div>
          <div className="lg:col-span-1 h-[320px]"><WeekdayPnlChart /></div>
          <div className="lg:col-span-1 h-[320px]"><TimeOfDayChart /></div>
       </div>

       {/* Grid of Specialized Distributions */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-[280px]"><TradeDistribution /></div>
          <div className="h-[280px]"><PnlBySideChart /></div>
          <div className="h-[280px]"><TimeRangePerformance /></div>
          <div className="h-[280px]"><TimeInPositionChart /></div>
          <div className="h-[280px]"><TickDistribution /></div>
          <div className="h-[280px]"><CommissionsPnl /></div>
       </div>
    </div>
  );
};

export default AnalyticsView;
