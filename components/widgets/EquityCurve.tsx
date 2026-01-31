
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';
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

const EquityCurve = () => (
  <Card className="h-full flex flex-col">
    <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Equity Curve</h3>
    </div>
    <div className="flex-grow min-h-[100px] w-full">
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
export default EquityCurve;
