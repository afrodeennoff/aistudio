
import React, { useState } from 'react';
import { Card } from '../../ui/Card';

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('integrations');

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-white mb-6">System Configuration</h2>
      
      <div className="flex gap-1 mb-8 border-b border-white/5">
         {['General', 'Integrations', 'Billing', 'Notifications'].map(tab => (
            <button 
               key={tab}
               onClick={() => setActiveTab(tab.toLowerCase())}
               className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all relative ${
                  activeTab === tab.toLowerCase() ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
               }`}
            >
               {tab}
               {activeTab === tab.toLowerCase() && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-500"></div>}
            </button>
         ))}
      </div>

      <div className="grid gap-6">
         {/* Broker Integrations */}
         <Card>
            <div className="flex justify-between items-center mb-6">
               <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Broker Connections</h3>
                  <p className="text-xs text-zinc-500 mt-1">Manage real-time data streams and API keys.</p>
               </div>
               <button className="text-[10px] font-bold uppercase bg-zinc-800 text-white px-3 py-1.5 rounded hover:bg-zinc-700 transition-colors">+ Add New</button>
            </div>

            <div className="space-y-4">
               {/* Tradovate */}
               <div className="p-4 border border-teal-500/30 bg-teal-500/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-black text-xs">TV</div>
                     <div>
                        <div className="text-sm font-bold text-white">Tradovate</div>
                        <div className="text-[10px] text-teal-400 flex items-center gap-1.5">
                           <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
                           Connected (Real-time)
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="text-right">
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Last Sync</div>
                        <div className="text-xs text-zinc-300 font-mono">Just now</div>
                     </div>
                     <button className="p-2 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white">Configure</button>
                  </div>
               </div>

               {/* Rithmic */}
               <div className="p-4 border border-white/5 bg-zinc-900/30 rounded-xl flex items-center justify-between opacity-75">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-[#0057b8] rounded-lg flex items-center justify-center font-bold text-white text-xs">R</div>
                     <div>
                        <div className="text-sm font-bold text-white">Rithmic</div>
                        <div className="text-[10px] text-zinc-500">Disconnected</div>
                     </div>
                  </div>
                  <button className="px-4 py-2 bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest rounded hover:bg-zinc-700">Connect</button>
               </div>

               {/* IBKR */}
               <div className="p-4 border border-white/5 bg-zinc-900/30 rounded-xl flex items-center justify-between opacity-75">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-[#d62329] rounded-lg flex items-center justify-center font-bold text-white text-xs">IB</div>
                     <div>
                        <div className="text-sm font-bold text-white">Interactive Brokers</div>
                        <div className="text-[10px] text-zinc-500">Available</div>
                     </div>
                  </div>
                  <button className="px-4 py-2 bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest rounded hover:bg-zinc-700">Connect</button>
               </div>
            </div>
         </Card>

         {/* Account Settings */}
         <Card>
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold text-white uppercase tracking-wider">Environment Variables</h3>
            </div>
            <div className="grid grid-cols-2 gap-6">
               <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Timezone</label>
                  <select className="w-full bg-zinc-900 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500/50">
                     <option>UTC (Coordinated Universal Time)</option>
                     <option>EST (New York)</option>
                     <option>PST (Los Angeles)</option>
                  </select>
               </div>
               <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Base Currency</label>
                  <select className="w-full bg-zinc-900 border border-white/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500/50">
                     <option>USD ($)</option>
                     <option>EUR (€)</option>
                     <option>GBP (£)</option>
                  </select>
               </div>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default SettingsView;
