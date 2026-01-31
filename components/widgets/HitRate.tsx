
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../ui/Card';

const HitRate = () => (
  <Card className="h-full flex flex-col justify-center">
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
export default HitRate;
