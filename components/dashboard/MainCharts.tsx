
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../ui/Card';

const mockPerformance = [
  { day: 'Mon', eqs: 85, pnl: 400 },
  { day: 'Tue', eqs: 92, pnl: -150 },
  { day: 'Wed', eqs: 45, pnl: 1200 },
  { day: 'Thu', eqs: 88, pnl: -200 },
  { day: 'Fri', eqs: 95, pnl: 600 },
  { day: 'Sat', eqs: 0, pnl: 0 },
  { day: 'Sun', eqs: 0, pnl: 0 },
];

const mockMonthly = [
  { name: 'Jan', val: 45 }, { name: 'Feb', val: 72 }, { name: 'Mar', val: 40 },
  { name: 'Apr', val: 55 }, { name: 'May', val: 38 }, { name: 'Jun', val: 65 },
  { name: 'Jul', val: 63 }
];

const pieData = [{ name: 'Winning', value: 43 }, { name: 'Losing', value: 29 }];
const PIE_COLORS = ['#2dd4bf', '#18181b'];

export const ExecutionScore = () => (
  <Card>
    <div className="flex justify-between items-start mb-6">
       <h3 className="text-sm font-medium text-zinc-400">Execution Score</h3>
       <div className="flex gap-2">
          <span className="p-1 hover:bg-white/10 rounded cursor-pointer text-zinc-500">
             <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></svg>
          </span>
       </div>
    </div>
    <div className="flex items-center gap-8">
       <div className="relative w-32 h-32 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
             <PieChart>
                <Pie data={pieData} innerRadius={50} outerRadius={60} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                   {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                   ))}
                </Pie>
             </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
             <span className="text-3xl font-bold text-white tracking-tighter">58%</span>
          </div>
       </div>
       <div className="space-y-4 flex-grow">
          <div>
             <div className="text-xs text-zinc-500 mb-1 font-medium">Clean Sessions</div>
             <div className="text-xl font-bold text-white tracking-tight">43</div>
          </div>
          <div>
             <div className="text-xs text-zinc-500 mb-1 font-medium">Violations</div>
             <div className="text-xl font-bold text-white tracking-tight">29</div>
          </div>
       </div>
    </div>
    <div className="mt-6 pt-4 border-t border-white/5 text-[10px] text-zinc-500 flex justify-between font-medium">
       <span>Monthly Trend</span>
       <span className="text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded">+8%</span>
    </div>
  </Card>
);

export const MonthlyPerformance = () => (
  <Card>
    <div className="flex justify-between items-start mb-2">
       <h3 className="text-sm font-medium text-zinc-400">Monthly Performance</h3>
       <div className="text-teal-400 text-xs font-bold bg-teal-500/10 px-2 py-1 rounded">+63%</div>
    </div>
    <div className="h-[180px] w-full mt-4">
       <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockMonthly} barSize={6}>
             <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', color: '#f4f4f5' }}
             />
             <Bar dataKey="val" radius={[4, 4, 4, 4]}>
                {mockMonthly.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={index === mockMonthly.length - 1 ? '#2dd4bf' : '#27272a'} />
                ))}
             </Bar>
          </BarChart>
       </ResponsiveContainer>
    </div>
    <div className="flex justify-between mt-2 px-2">
       {mockMonthly.map(m => (
          <span key={m.name} className="text-[9px] text-zinc-600 font-bold uppercase">{m.name}</span>
       ))}
    </div>
  </Card>
);

export const EquityCurve = () => (
  <Card>
    <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Equity Curve</h3>
    </div>
    <div className="h-[180px] w-full">
       <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockPerformance}>
             <defs>
                <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.2}/>
                   <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                </linearGradient>
             </defs>
             <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', color: '#f4f4f5' }}
             />
             <Area type="monotone" dataKey="pnl" stroke="#2dd4bf" strokeWidth={2} fill="url(#colorPnl)" />
          </AreaChart>
       </ResponsiveContainer>
    </div>
    <div className="flex justify-between text-[10px] text-zinc-500 mt-2 font-medium">
       <span>Last 7 Days</span>
       <span className="text-teal-400 font-bold">+ $2,450</span>
    </div>
  </Card>
);
