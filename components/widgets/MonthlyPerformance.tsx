
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, Tooltip, Cell } from 'recharts';
import { Card } from '../ui/Card';

const mockMonthly = [
  { name: 'Jan', val: 45 }, { name: 'Feb', val: 72 }, { name: 'Mar', val: 40 },
  { name: 'Apr', val: 55 }, { name: 'May', val: 38 }, { name: 'Jun', val: 65 },
  { name: 'Jul', val: 63 }
];

const MonthlyPerformance = () => (
  <Card className="h-full flex flex-col">
    <div className="flex justify-between items-start mb-2">
       <h3 className="text-sm font-medium text-zinc-400">Monthly Performance</h3>
       <div className="text-teal-400 text-xs font-bold bg-teal-500/10 px-2 py-1 rounded">+63%</div>
    </div>
    <div className="flex-grow min-h-[100px] w-full mt-2">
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
export default MonthlyPerformance;
