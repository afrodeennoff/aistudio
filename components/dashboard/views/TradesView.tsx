
import React from 'react';
import { TradeTableReview } from '../../widgets/FunctionalWidgets';

const TradesView = () => {
  return (
    <div className="h-full p-6 flex flex-col">
       <div className="flex justify-between items-end mb-6">
          <div>
             <h2 className="text-2xl font-bold text-white mb-1">Execution Ledger</h2>
             <p className="text-sm text-zinc-500">Immutable record of all market interactions.</p>
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 bg-zinc-900 border border-white/10 rounded text-xs font-bold text-zinc-400 hover:text-white transition-colors">Import CSV</button>
             <button className="px-4 py-2 bg-teal-500 text-black rounded text-xs font-bold hover:bg-teal-400 transition-colors">+ Manual Trade</button>
          </div>
       </div>
       <div className="flex-grow min-h-0">
          <TradeTableReview />
       </div>
    </div>
  );
};

export default TradesView;
