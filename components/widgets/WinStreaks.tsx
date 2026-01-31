
import React from 'react';
import { Card } from '../ui/Card';

const WinStreaks = () => (
  <Card className="h-full flex flex-col justify-center">
    <div className="flex justify-between items-start">
       <h3 className="text-sm font-medium text-zinc-400">Win Streaks</h3>
    </div>
    <div className="mt-4 mb-2">
       <span className="text-3xl font-bold text-white tracking-tight">5</span>
       <span className="ml-2 text-xs font-bold text-zinc-500 bg-white/5 px-1.5 py-0.5 rounded">Max: 12</span>
    </div>
  </Card>
);
export default WinStreaks;
