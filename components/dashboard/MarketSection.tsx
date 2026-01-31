
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';

export const MarketSentimentWidget = () => (
  <Card className="h-full">
     <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Market Sentiment</h3>
       <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">AI Derived</span>
    </div>
    <div className="flex items-center justify-center py-4">
        <div className="relative w-32 h-16 overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-zinc-800 rounded-t-full"></div>
             <div className="w-full h-full bg-zinc-800 rounded-t-full relative overflow-hidden">
                 <motion.div 
                    initial={{ rotate: -90 }}
                    animate={{ rotate: 45 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full h-full bg-gradient-to-r from-red-500 via-yellow-500 to-teal-500 origin-bottom"
                 />
             </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-24 h-24 bg-[#030303] rounded-full flex items-center justify-center border-4 border-[#030303] z-10">
                  <span className="text-xl font-bold text-white -mt-6">Bullish</span>
              </div>
        </div>
    </div>
    <div className="flex justify-between text-[10px] uppercase font-bold text-zinc-500 mt-4 px-2">
        <span>Bearish</span>
        <span>Bullish</span>
    </div>
  </Card>
);

export const ActiveSessionsWidget = () => {
    const sessions = [
        { name: 'London', status: 'Open', time: '14:32', color: 'text-teal-400' },
        { name: 'New York', status: 'Open', time: '09:32', color: 'text-teal-400' },
        { name: 'Tokyo', status: 'Closed', time: '23:32', color: 'text-zinc-600' },
        { name: 'Sydney', status: 'Closed', time: '01:32', color: 'text-zinc-600' },
    ];
    return (
        <Card className="h-full">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-zinc-400">Active Sessions</h3>
            </div>
            <div className="space-y-3">
                {sessions.map(s => (
                    <div key={s.name} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                        <div className="flex items-center gap-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${s.status === 'Open' ? 'bg-teal-500 shadow-[0_0_5px_#2dd4bf] animate-pulse' : 'bg-zinc-700'}`}></div>
                             <span className={`text-xs font-bold ${s.status === 'Open' ? 'text-white' : 'text-zinc-600'}`}>{s.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500">{s.time}</span>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export const NewsFeedWidget = () => {
    const news = [
        { time: '2m', title: 'Fed Chair Powell to speak at 14:00 EST', impact: 'High' },
        { time: '15m', title: 'US CPI Data comes in lower than expected', impact: 'High' },
        { time: '1h', title: 'Tech sector sees minor correction pre-market', impact: 'Low' },
    ];
    return (
        <Card className="h-full">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-zinc-400">Market Intelligence</h3>
                <div className="flex gap-1">
                    <span className="w-1 h-1 rounded-full bg-teal-500"></span>
                    <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
                </div>
            </div>
            <div className="space-y-4">
                {news.map((n, i) => (
                    <div key={i} className="flex gap-3 group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2">
                        <div className="flex flex-col items-center gap-1 min-w-[30px] pt-1">
                            <span className="text-[9px] text-zinc-500 font-mono">{n.time}</span>
                            <div className={`w-0.5 h-full ${n.impact === 'High' ? 'bg-red-500/50' : 'bg-zinc-800'} rounded-full`}></div>
                        </div>
                        <div>
                            <p className="text-xs text-zinc-300 font-medium group-hover:text-teal-400 transition-colors leading-snug">{n.title}</p>
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${n.impact === 'High' ? 'text-red-400' : 'text-zinc-600'}`}>{n.impact} Impact</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export const AICommandWidget = () => (
    <Card className="h-full flex flex-col justify-between">
        <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-teal-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
                AI Command
            </h3>
        </div>
        <div className="flex-grow bg-[#050505] border border-white/5 rounded-lg p-3 mb-3 font-mono text-[10px] text-zinc-400 overflow-hidden relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <p className="mb-2">> System: Monitoring execution latency...</p>
            <p className="mb-2">> System: No behavioral anomalies detected.</p>
            <p className="text-teal-500">> AI: What is your objective for this session?</p>
            <div className="w-2 h-4 bg-teal-500/50 inline-block animate-pulse align-middle ml-1"></div>
        </div>
        <div className="flex gap-2">
            <input type="text" placeholder="Type command..." className="bg-transparent border-b border-zinc-700 w-full text-xs text-white focus:border-teal-500 focus:outline-none py-1" />
        </div>
    </Card>
)
