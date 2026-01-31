
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, Tooltip } from 'recharts';
import { Card } from '../ui/Card';

const hourlyStats = [
  { time: '09:00', win: 4, loss: 1 },
  { time: '10:00', win: 5, loss: 2 },
  { time: '11:00', win: 2, loss: 3 },
  { time: '12:00', win: 1, loss: 1 },
  { time: '13:00', win: 3, loss: 0 },
];

const SessionEfficiency = () => (
  <Card className="h-full flex flex-col">
    <div className="flex justify-between items-center mb-6">
       <h3 className="text-sm font-medium text-zinc-400">Session Efficiency</h3>
       <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
          <span className="text-teal-500">Win</span>
          <span className="text-zinc-600">Loss</span>
       </div>
    </div>
    <div className="flex-grow w-full">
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
export default SessionEfficiency;
