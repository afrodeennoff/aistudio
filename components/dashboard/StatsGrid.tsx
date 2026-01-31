
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../ui/Card';

export const PortfolioValue = () => (
  <Card>
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Portfolio Value</h3>
       <div className="flex gap-1 text-zinc-600">
           <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="12" r="2"/></svg>
       </div>
    </div>
    <div className="mt-4 mb-2">
       <span className="text-3xl font-bold text-white tracking-tight">$104,248</span>
       <span className="ml-2 text-xs font-bold text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded">↗ 26%</span>
    </div>
  </Card>
);

export const ProfitFactor = () => (
  <Card>
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Profit Factor</h3>
    </div>
    <div className="mt-4 mb-2">
       <span className="text-3xl font-bold text-white tracking-tight">2.21</span>
       <span className="ml-2 text-xs font-bold text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded">↗ 0.4</span>
    </div>
  </Card>
);

export const HitRate = () => (
  <Card>
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Hit Rate</h3>
    </div>
    <div className="flex items-center gap-4 mt-2">
       <div className="relative w-16 h-16">
          <ResponsiveContainer width="100%" height="100%">
             <PieChart>
                <Pie data={[{value: 61}, {value: 39}]} innerRadius={22} outerRadius={28} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                   <Cell fill="#2dd4bf" />
                   <Cell fill="#18181b" />
                </Pie>
             </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-xs font-bold text-white">61%</span>
          </div>
       </div>
       <div>
          <div className="text-2xl font-bold text-white tracking-tight">872</div>
          <div className="text-[10px] text-zinc-500 font-medium">Trades</div>
       </div>
    </div>
  </Card>
);

export const WinStreaks = () => (
  <Card>
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Win Streaks</h3>
    </div>
    <div className="mt-4 mb-2">
       <span className="text-3xl font-bold text-white tracking-tight">5</span>
       <span className="ml-2 text-xs font-bold text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded">Max: 12</span>
    </div>
  </Card>
);
