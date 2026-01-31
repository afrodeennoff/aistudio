
import React from 'react';
import { Card } from '../ui/Card';

const AICommandWidget = () => (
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
            <p className="text-teal-500">> AI: What is your objective?</p>
            <div className="w-2 h-4 bg-teal-500/50 inline-block animate-pulse align-middle ml-1"></div>
        </div>
        <div className="flex gap-2">
            <input type="text" placeholder="Type command..." className="bg-transparent border-b border-zinc-700 w-full text-xs text-white focus:border-teal-500 focus:outline-none py-1" />
        </div>
    </Card>
)
export default AICommandWidget;
