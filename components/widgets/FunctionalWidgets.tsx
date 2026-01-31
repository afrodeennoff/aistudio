import React from 'react';
import { Card } from '../ui/Card';
import { useStore } from '../../context/Store';

export const TradeTableReview = () => {
  const { trades } = useStore();
  
  return (
    <Card className="h-full border-white/[0.04] p-0 flex flex-col">
        <div className="px-5 py-4 border-b border-white/[0.05] flex justify-between items-center bg-[#0a0a0a] flex-shrink-0">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Execution Ledger</h3>
            <span className="text-[9px] text-zinc-600 font-mono tracking-widest">{trades.length} RECS_ACTIVE</span>
        </div>
        <div className="flex-grow overflow-auto no-scrollbar relative">
            <table className="w-full text-left border-collapse min-w-[700px]">
                <thead className="sticky top-0 bg-[#0a0a0a] z-10 shadow-sm">
                    <tr className="text-[9px] uppercase text-zinc-600 font-bold border-b border-white/[0.03]">
                        <th className="px-6 py-4 tracking-widest">Ticker</th>
                        <th className="px-6 py-4 tracking-widest">Side</th>
                        <th className="px-6 py-4 text-right tracking-widest">PnL</th>
                        <th className="px-6 py-4 text-center tracking-widest">Grade</th>
                        <th className="px-6 py-4 text-right tracking-widest">Execution Date</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.02] text-[12px] text-zinc-400 font-mono">
                    {trades.map((t) => (
                        <tr key={t.id} className="hover:bg-white/[0.01] transition-colors group">
                            <td className="px-6 py-3.5 text-white font-bold group-hover:text-teal-400 transition-colors">{t.symbol}</td>
                            <td className="px-6 py-3.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.side === 'LONG' ? 'text-emerald-400 bg-emerald-500/5' : 'text-rose-500 bg-rose-500/5'}`}>{t.side}</span>
                            </td>
                            <td className={`px-6 py-3.5 text-right font-bold ${t.pnl >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                                {t.pnl >= 0 ? '+' : ''}{t.pnl.toLocaleString('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0})}
                            </td>
                            <td className="px-6 py-3.5 text-center">
                                <span className="text-[10px] border border-white/10 px-2 py-0.5 rounded-full bg-zinc-900/50">A+</span>
                            </td>
                            <td className="px-6 py-3.5 text-right text-zinc-600 group-hover:text-zinc-400 transition-colors">
                                {new Date(t.date).toLocaleDateString('en-GB', {day: '2-digit', month: 'short', year: 'numeric'}).toUpperCase()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </Card>
  );
};

export const ChatWidget = () => (
    <Card className="h-full border-white/[0.04] flex flex-col">
        <div className="px-5 py-4 border-b border-white/[0.05] flex items-center justify-between flex-shrink-0 bg-[#0a0a0a]">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Neural Link</h3>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
        </div>
        <div className="flex-grow p-6 overflow-y-auto space-y-5 font-mono text-[11px] no-scrollbar">
            <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5 text-zinc-400 leading-relaxed relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-teal-500/40"></div>
                <span className="text-teal-500 font-bold block mb-1.5 tracking-widest text-[9px]">SYSTEM_DAEMON:</span>
                Execution drift detected on $ES during London open. Correlation with sleep deprivation (6.2h) identified. Adjust risk profile.
            </div>
            <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 text-emerald-100/70 text-right relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1 h-full bg-emerald-500/40"></div>
                <span className="text-emerald-500 font-bold block mb-1.5 tracking-widest text-[9px]">OPERATOR:</span>
                Acknowledge. Setting hard risk stop at -$2,400 for current session. Strategy: Mean reversion on 15m VWAP.
            </div>
        </div>
        <div className="p-4 border-t border-white/[0.05] bg-[#050505] flex-shrink-0">
            <div className="relative">
                <input type="text" placeholder="CMD_PROMPT_INPUT..." className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-[12px] font-mono text-white focus:outline-none focus:border-teal-500/40 focus:bg-zinc-900/50 transition-all placeholder:text-zinc-700" />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-teal-500/50 font-bold uppercase tracking-widest pointer-events-none">Enter</div>
            </div>
        </div>
    </Card>
);

export const PropFirmOverview = () => (
    <Card className="h-full border-white/[0.04] flex flex-col">
        <div className="px-5 py-4 border-b border-white/[0.05] bg-[#0a0a0a]">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Account Registry</h3>
        </div>
        <div className="flex-grow overflow-auto p-5 space-y-4 no-scrollbar">
            {[
                { name: 'Apex 50k', profit: '$4,200', target: '$3k', progress: 100, status: 'QUALIFIED' },
                { name: 'MFF 100k', profit: '$2,100', target: '$6k', progress: 35, status: 'ACTIVE' },
                { name: 'Topstep 50k', profit: '-$400', target: '$3k', progress: 0, status: 'RESTRICTED' }
            ].map((firm, i) => (
                <div key={i} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl transition-all hover:bg-white/[0.04] group">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-white group-hover:text-teal-400 transition-colors tracking-tight">{firm.name}</span>
                            <span className={`text-[8px] font-bold tracking-widest mt-0.5 ${firm.status === 'QUALIFIED' ? 'text-emerald-500' : firm.status === 'RESTRICTED' ? 'text-rose-500' : 'text-zinc-500'}`}>{firm.status}</span>
                        </div>
                        <span className={`text-[12px] font-mono font-bold ${firm.progress >= 100 ? 'text-emerald-400' : firm.profit.startsWith('-') ? 'text-rose-500' : 'text-zinc-400'}`}>{firm.profit}</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                        <div className={`h-full transition-all duration-1000 ${firm.progress >= 100 ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-teal-500'}`} style={{ width: `${firm.progress}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);