
import React from 'react';
import { Card } from '../ui/Card';

const PortfolioValue = () => (
  <Card className="h-full flex flex-col justify-center">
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
export default PortfolioValue;
