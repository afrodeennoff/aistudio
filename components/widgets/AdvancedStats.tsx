import React from 'react';
import { Card } from '../ui/Card';

const StatCard = ({ title, value, trend, color = "text-white" }: { title: string, value: string, trend?: string, color?: string }) => (
  <Card className="h-full px-5 py-4 border-white/[0.03] flex flex-col justify-center">
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col min-w-0">
        <h3 className="text-[9px] uppercase font-bold text-zinc-500 tracking-[0.15em] truncate mb-1">{title}</h3>
        <div className={`font-mono font-bold text-xl tracking-tight truncate leading-none ${color}`}>
          {value}
        </div>
      </div>
      {trend && (
        <div className={`text-[10px] font-mono font-bold px-1.5 py-1 rounded bg-zinc-900/50 border border-white/5 flex-shrink-0 ${trend.startsWith('+') || trend.startsWith('↗') ? 'text-emerald-400' : 'text-rose-500'}`}>
          {trend}
        </div>
      )}
    </div>
  </Card>
);

export const AveragePositionTime = () => <StatCard title="Avg Duration" value="42m" trend="+4m" />;
export const CumulativePnl = () => <StatCard title="Realized PnL" value="$104,248" trend="+12.4%" color="text-emerald-400" />;
export const TradePerformance = () => <StatCard title="Win Rate" value="61.4%" trend="+2.1%" />;
export const ProfitFactor = () => <StatCard title="Profit Factor" value="2.21" trend="↗ 0.4" />;
export const WinningStreak = () => <StatCard title="Max Streak" value="12" trend="↗ 2" color="text-emerald-400" />;
export const ExpectancyRatio = () => <StatCard title="Expectancy" value="0.45" trend="+0.05" />;

export const StatisticsWidget = () => (
    <Card className="p-6 bg-[#080808]/80 h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Engine Diagnostics</h3>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 gap-y-8 gap-x-10 flex-grow content-center">
            <div>
                <div className="text-[9px] text-zinc-600 uppercase font-bold mb-1.5 tracking-widest">Net Profit</div>
                <div className="text-3xl font-mono font-bold text-emerald-400 tabular-nums">$104,248</div>
            </div>
            <div>
                <div className="text-[9px] text-zinc-600 uppercase font-bold mb-1.5 tracking-widest">Trades</div>
                <div className="text-3xl font-mono font-bold text-white tabular-nums">892</div>
            </div>
            <div>
                <div className="text-[9px] text-zinc-600 uppercase font-bold mb-1.5 tracking-widest">Drawdown</div>
                <div className="text-3xl font-mono font-bold text-rose-500 tabular-nums">-4.2%</div>
            </div>
            <div>
                <div className="text-[9px] text-zinc-600 uppercase font-bold mb-1.5 tracking-widest">Sharpe</div>
                <div className="text-3xl font-mono font-bold text-teal-400 tabular-nums">1.85</div>
            </div>
        </div>
    </Card>
);