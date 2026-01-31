import React, { useMemo } from 'react';
import { Card } from '../ui/Card';

export const CalendarWidget = () => {
  const weeksData = useMemo(() => {
    const weeks = [];
    let day = 1;
    // Generate 5 weeks of data for a standard monthly cycle
    for (let w = 0; w < 5; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        if (day > 30) {
          week.push(null);
        } else {
          // Semi-deterministic PnL and trade count generation for professional simulation
          const pnl = (Math.sin(day * 0.5) * 550) + (Math.cos(day * 0.2) * 280);
          const tradeCount = Math.floor(Math.abs(Math.sin(day)) * 12) + 2;
          week.push({ day, pnl, tradeCount });
          day++;
        }
      }
      // Aggregate data per week
      const totalPnl = week.reduce((acc, d) => acc + (d ? d.pnl : 0), 0);
      const totalTrades = week.reduce((acc, d) => acc + (d ? d.tradeCount : 0), 0);
      weeks.push({ days: week, totalPnl, totalTrades });
    }
    return weeks;
  }, []);

  const monthlyTotal = useMemo(() => {
    return weeksData.reduce((acc, w) => acc + w.totalPnl, 0);
  }, [weeksData]);

  return (
    <Card className="h-full border-white/[0.04] p-0 flex flex-col bg-[#050505]/60 overflow-hidden shadow-2xl">
       {/* Widget Header: Clinical Typography & Status Indicators */}
       <div className="px-6 py-4 border-b border-white/[0.05] flex justify-between items-center bg-[#0a0a0a]/95 backdrop-blur-md flex-shrink-0">
         <div className="flex flex-col gap-1">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Execution Matrix</h3>
            <span className="text-[8px] text-zinc-600 font-mono tracking-widest uppercase opacity-60">Cycle_ID: OCT_2024_CORE</span>
         </div>
         <div className="flex items-center gap-6">
            <div className="flex gap-4 text-[9px] font-mono font-bold text-zinc-500">
               <div className="flex items-center gap-2 group cursor-help">
                  <span className="w-2 h-2 rounded-full bg-emerald-500/40 border border-emerald-500/20 group-hover:bg-emerald-500/80 transition-all duration-300"></span>
                  <span className="group-hover:text-zinc-300 transition-colors tracking-widest uppercase">Yield+</span>
               </div>
               <div className="flex items-center gap-2 group cursor-help">
                  <span className="w-2 h-2 rounded-full bg-rose-500/40 border border-rose-500/20 group-hover:bg-rose-500/80 transition-all duration-300"></span>
                  <span className="group-hover:text-zinc-300 transition-colors tracking-widest uppercase">Yield-</span>
               </div>
            </div>
         </div>
       </div>

       {/* Calendar Grid Container: Auto-fitting with balanced spacing */}
       <div className="flex-grow overflow-auto no-scrollbar p-6">
          <div className="grid grid-cols-8 gap-3 min-w-[500px]">
             {/* Column Headers */}
             {['MON','TUE','WED','THU','FRI','SAT','SUN', 'Σ SUM'].map((d, i) => (
                <div key={i} className={`text-center text-[9px] font-bold mb-3 tracking-[0.3em] ${i === 7 ? 'text-teal-500/90 border-l border-white/10 ml-1' : 'text-zinc-700'}`}>
                  {d}
                </div>
             ))}
             
             {weeksData.map((week, wIdx) => (
                <React.Fragment key={wIdx}>
                    {/* Daily Cells: Balanced padding (p-4) and prominent font sizing */}
                    {week.days.map((d, dIdx) => (
                        <div key={`${wIdx}-${dIdx}`} className={`aspect-square rounded-xl border flex flex-col p-4 transition-all duration-300 group/cell ${
                          !d ? 'border-transparent' : d.pnl > 0 
                            ? 'bg-emerald-500/[0.04] border-emerald-500/10 hover:bg-emerald-500/[0.1] hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.06)]' 
                            : 'bg-rose-500/[0.04] border-rose-500/10 hover:bg-rose-500/[0.1] hover:border-rose-500/40 hover:shadow-[0_0_20px_rgba(244,63,94,0.06)]'
                        }`}>
                          {d && (
                            <>
                              <div className="flex justify-between items-start w-full opacity-60 group-hover/cell:opacity-100 transition-opacity">
                                <span className="text-[10px] font-mono font-bold text-zinc-500 tracking-tight">{d.day.toString().padStart(2, '0')}</span>
                                {/* Trade Count: Distinct badge */}
                                <div className="flex items-center bg-zinc-900/80 px-1.5 py-0.5 rounded border border-white/5">
                                    <span className="text-[8px] font-mono text-zinc-400 font-bold uppercase">{d.tradeCount}</span>
                                </div>
                              </div>
                              <div className="flex-grow flex items-center justify-center">
                                {/* PnL Value: Condition-coded and enlarged font */}
                                <span className={`text-[15px] font-mono font-bold tracking-tighter transition-transform group-hover/cell:scale-105 ${d.pnl > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                  {d.pnl > 0 ? '+' : '-'}{Math.abs(d.pnl) > 999 ? (Math.abs(d.pnl)/1000).toFixed(1)+'k' : Math.floor(Math.abs(d.pnl))}
                                </span>
                              </div>
                            </>
                          )}
                        </div>
                    ))}
                    
                    {/* Weekly Total Summary: Visually distinct (Σ Column) */}
                    <div className="aspect-square flex flex-col p-4 border-l border-white/10 bg-[#0a0a0a]/60 rounded-xl group/total hover:bg-zinc-900/60 transition-all ml-1 shadow-inner border border-white/5">
                        <div className="flex justify-between items-start w-full opacity-40">
                            <span className="text-[8px] font-bold text-teal-600 tracking-widest uppercase">WEEK</span>
                            <span className="text-[9px] font-mono text-zinc-500 font-bold">{week.totalTrades}</span>
                        </div>
                        <div className="flex-grow flex items-center justify-center">
                            <span className={`text-[15px] font-mono font-bold tracking-tighter ${week.totalPnl > 0 ? 'text-teal-400' : 'text-rose-500/90'}`}>
                                {week.totalPnl > 0 ? '+' : '-'}{Math.abs(week.totalPnl) > 999 ? (Math.abs(week.totalPnl)/1000).toFixed(1)+'k' : Math.floor(Math.abs(week.totalPnl))}
                            </span>
                        </div>
                    </div>
                </React.Fragment>
             ))}
          </div>
       </div>
       
       {/* Persistent Monthly Summary: Clearly labeled and formatted at the bottom */}
       <div className="px-8 py-6 bg-[#0a0a0a] border-t border-white/10 flex items-center justify-between flex-shrink-0 backdrop-blur-2xl">
          <div className="flex items-center gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.25em] mb-0.5">Aggregate_Monthly_Yield</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-[18px] font-mono font-bold tabular-nums tracking-tight ${monthlyTotal >= 0 ? 'text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'text-rose-500'}`}>
                  {monthlyTotal >= 0 ? '+' : '-'}${Math.abs(monthlyTotal).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-[9px] text-zinc-700 font-mono font-bold uppercase tracking-widest">USD</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end gap-1">
                <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-[0.25em] mb-0.5">Process_Reliability</span>
                <span className="text-[14px] font-mono font-bold text-teal-500/90 tracking-widest">92.4%</span>
            </div>
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-20"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500 shadow-[0_0_15px_#14b8a6]"></span>
            </div>
          </div>
       </div>
    </Card>
  );
};