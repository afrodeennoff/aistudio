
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

const NetProfitByAsset = () => (
  <Card className="h-full flex flex-col">
    <div className="flex justify-between items-center mb-6">
       <h3 className="text-sm font-medium text-zinc-400">Net Profit by Asset</h3>
       <div className="text-[10px] font-mono text-zinc-500">Current Month</div>
    </div>
    <div className="flex-grow w-full">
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
export default NetProfitByAsset;
