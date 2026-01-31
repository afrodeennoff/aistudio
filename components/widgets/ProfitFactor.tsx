
import React from 'react';
import { Card } from '../ui/Card';

const ProfitFactor = () => (
  <Card className="h-full flex flex-col justify-center">
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Profit Factor</h3>
    </div>
    <div className="mt-4 mb-2">
       <span className="text-3xl font-bold text-white tracking-tight">2.21</span>
       <span className="ml-2 text-xs font-bold text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded">↗ 0.4</span>
    </div>
  </Card>
);
export default ProfitFactor;
