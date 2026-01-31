
import React from 'react';
import { Card } from '../ui/Card';

const logs = [
  { id: 'TX-902', time: '14:02 EST', symbol: 'NAS100', status: 'VIOLATION', reason: 'Added to loser', impact: '-$420' },
  { id: 'TX-901', time: '10:15 EST', symbol: 'NAS100', status: 'CLEAN', reason: 'Rule Adherent', impact: '+$1200' },
  { id: 'TX-899', time: '09:30 EST', symbol: 'XAUUSD', status: 'CLEAN', reason: 'Rule Adherent', impact: '-$150' },
  { id: 'TX-898', time: '09:15 EST', symbol: 'US30', status: 'CLEAN', reason: 'Rule Adherent', impact: '+$340' },
];

const RecentTransactions = () => (
  <Card className="p-0 h-full flex flex-col">
     <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-sm font-bold text-zinc-300">Transactions</h3>
        <button className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-teal-400 transition-colors">View All</button>
     </div>
     <div className="overflow-x-auto flex-grow custom-scrollbar">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-white/[0.02] text-[10px] uppercase text-zinc-500 border-b border-white/5">
             <th className="px-6 py-4 font-medium tracking-wider">Asset</th>
             <th className="px-6 py-4 font-medium tracking-wider">Status</th>
             <th className="px-6 py-4 font-medium tracking-wider">Type</th>
             <th className="px-6 py-4 font-medium tracking-wider">Date</th>
             <th className="px-6 py-4 font-medium tracking-wider text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {logs.map((log) => (
            <tr key={log.id} className="hover:bg-white/[0.02] transition-colors group">
               <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-[10px] font-bold text-zinc-400 group-hover:text-white transition-colors">
                        {log.symbol.substring(0,2)}
                     </div>
                     <div className="text-sm font-bold text-white">{log.symbol}</div>
                  </div>
               </td>
               <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    log.status === 'CLEAN' ? 'text-teal-400 bg-teal-500/10' : 'text-red-400 bg-red-500/10'
                  }`}>
                    {log.status === 'CLEAN' ? 'Success' : 'Failed'}
                  </span>
               </td>
               <td className="px-6 py-4 text-xs text-zinc-400 font-medium">Spot Limit</td>
               <td className="px-6 py-4 text-xs text-zinc-500 font-mono">{log.time}</td>
               <td className={`px-6 py-4 text-sm font-bold text-right font-mono ${log.impact.startsWith('+') ? 'text-teal-400' : 'text-white'}`}>
                  {log.impact}
               </td>
            </tr>
          ))}
        </tbody>
      </table>
     </div>
  </Card>
);
export default RecentTransactions;
