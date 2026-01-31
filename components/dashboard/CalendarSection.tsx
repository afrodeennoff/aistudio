
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, Tooltip } from 'recharts';
import { Card } from '../ui/Card';

const assetPerformance = [
  { name: 'NAS', pnl: 4520 },
  { name: 'XAU', pnl: 2100 },
  { name: 'US30', pnl: -1200 },
  { name: 'BTC', pnl: -400 },
  { name: 'EUR', pnl: 850 },
];

export const CalendarWidget = () => {
  const days = Array.from({length: 31}, (_, i) => {
    const date = i + 1;
    const state = Math.random() > 0.7 ? 0 : Math.random() > 0.5 ? 1 : 2; 
    const pnl = state === 1 ? Math.floor(Math.random() * 800) + 100 : state === 2 ? -Math.floor(Math.random() * 400) - 50 : 0;
    return { date, state, pnl };
  });

  return (
    <Card className="h-full flex flex-col">
       <div className="flex justify-between items-center mb-6">
         <h3 className="text-sm font-medium text-zinc-400">Execution Calendar</h3>
         <div className="flex gap-3 text-[9px] uppercase font-bold tracking-wider text-zinc-600">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_5px_#2dd4bf]"></span>Win</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_5px_#ef4444]"></span>Loss</span>
         </div>
       </div>
       <div className="flex-grow grid grid-cols-7 gap-2 auto-rows-fr">
         {['M','T','W','T','F','S','S'].map(day => (
           <div key={day} className="text-center text-[10px] text-zinc-600 font-bold">{day}</div>
         ))}
         <div className="col-span-2"></div> 
         {days.map((d) => (
           <div key={d.date} className={`
             rounded-lg border flex flex-col items-center justify-center relative group transition-all duration-300 hover:scale-105 min-h-[40px]
             ${d.state === 1 ? 'bg-teal-500/5 border-teal-500/20 hover:bg-teal-500/10' : d.state === 2 ? 'bg-red-500/5 border-red-500/20 hover:bg-red-500/10' : 'bg-zinc-900/30 border-white/5 hover:bg-zinc-800/50'}
           `}>
             <span className={`text-[9px] font-bold ${d.state === 0 ? 'text-zinc-700' : 'text-zinc-300'}`}>{d.date}</span>
             {d.state !== 0 && (
               <span className={`text-[8px] font-mono font-bold mt-0.5 ${d.state === 1 ? 'text-teal-400' : 'text-red-400'}`}>
                 {d.state === 1 ? '+' : ''}{Math.abs(d.pnl) >= 1000 ? (d.pnl/1000).toFixed(1)+'k' : d.pnl}
               </span>
             )}
           </div>
         ))}
       </div>
    </Card>
  );
};

export const NetProfitByAsset = () => (
  <Card>
    <div className="flex justify-between items-center mb-6">
       <h3 className="text-sm font-medium text-zinc-400">Net Profit by Asset</h3>
       <div className="text-[10px] font-mono text-zinc-500">Current Month</div>
    </div>
    <div className="h-[200px]">
       <ResponsiveContainer width="100%" height="100%">
          <BarChart data={assetPerformance} layout="vertical" barSize={12} margin={{ left: 10, right: 10 }}>
             <XAxis type="number" hide />
             <YAxis dataKey="name" type="category" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} width={40} />
             <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', color: '#f4f4f5' }}
             />
             <Bar dataKey="pnl" radius={[0, 4, 4, 0]}>
               {assetPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.pnl > 0 ? '#2dd4bf' : '#3f3f46'} />
               ))}
             </Bar>
          </BarChart>
       </ResponsiveContainer>
    </div>
  </Card>
);
