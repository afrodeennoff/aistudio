
import React from 'react';
import { Card } from '../ui/Card';

const PsychologyMonitor = () => (
  <Card className="h-full flex flex-col">
     <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Psychological State</h3>
       <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400 bg-teal-500/10 px-2 py-1 rounded">Optimal</span>
    </div>
    <div className="grid grid-cols-3 gap-2 text-center flex-grow items-center">
       <div className="p-2 bg-zinc-900/50 rounded-xl border border-white/5 h-full flex flex-col justify-center">
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Tilt</div>
          <div className="text-base font-bold text-white">4%</div>
       </div>
       <div className="p-2 bg-zinc-900/50 rounded-xl border border-white/5 h-full flex flex-col justify-center">
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Focus</div>
          <div className="text-base font-bold text-white">9.2</div>
       </div>
       <div className="p-2 bg-zinc-900/50 rounded-xl border border-white/5 h-full flex flex-col justify-center">
          <div className="text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Fatigue</div>
          <div className="text-base font-bold text-teal-400">Low</div>
       </div>
    </div>
  </Card>
);
export default PsychologyMonitor;
