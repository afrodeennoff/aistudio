
import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, Tooltip } from 'recharts';
import { Card } from '../ui/Card';

const hourlyStats = [
  { time: '09:00', win: 4, loss: 1 },
  { time: '10:00', win: 5, loss: 2 },
  { time: '11:00', win: 2, loss: 3 },
  { time: '12:00', win: 1, loss: 1 },
  { time: '13:00', win: 3, loss: 0 },
];

export const DailyDrawdown = () => (
  <Card className="h-full">
    <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Daily Drawdown Limit</h3>
    </div>
    <div className="relative pt-2">
       <div className="flex justify-between text-xs font-bold text-zinc-500 mb-2">
          <span>Current: -$1,200</span>
          <span>Max: -$3,000</span>
       </div>
       <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
             initial={{ width: 0 }}
             animate={{ width: '40%' }}
             className="h-full bg-teal-500"
          />
       </div>
       <div className="mt-4 text-[10px] text-zinc-500 text-center">
          You have <span className="text-white font-bold">$1,800</span> remaining risk allowance.
       </div>
    </div>
  </Card>
);

export const SessionEfficiency = () => (
  <Card>
    <div className="flex justify-between items-center mb-6">
       <h3 className="text-sm font-medium text-zinc-400">Session Efficiency (Hourly)</h3>
       <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
          <span className="text-teal-500">Win</span>
          <span className="text-zinc-600">Loss</span>
       </div>
    </div>
    <div className="h-[200px]">
       <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hourlyStats} barSize={20}>
             <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
             <XAxis dataKey="time" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} />
             <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px', fontSize: '12px', color: '#f4f4f5' }}
             />
             <Bar dataKey="win" stackId="a" fill="#2dd4bf" />
             <Bar dataKey="loss" stackId="a" fill="#27272a" radius={[4, 4, 0, 0]} />
          </BarChart>
       </ResponsiveContainer>
    </div>
  </Card>
);

export const PsychologyMonitor = () => (
  <Card>
     <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Psychological State Monitor</h3>
       <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400 bg-teal-500/10 px-2 py-1 rounded">Optimal</span>
    </div>
    <div className="grid grid-cols-3 gap-4 text-center">
       <div className="p-3 bg-zinc-900/50 rounded-xl border border-white/5">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Tilt Level</div>
          <div className="text-lg font-bold text-white">4%</div>
       </div>
       <div className="p-3 bg-zinc-900/50 rounded-xl border border-white/5">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Focus</div>
          <div className="text-lg font-bold text-white">9.2/10</div>
       </div>
       <div className="p-3 bg-zinc-900/50 rounded-xl border border-white/5">
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Fatigue</div>
          <div className="text-lg font-bold text-teal-400">Low</div>
       </div>
    </div>
  </Card>
);
