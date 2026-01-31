
import React from 'react';
import { Card } from '../ui/Card';

const ActiveSessionsWidget = () => {
    const sessions = [
        { name: 'London', status: 'Open', time: '14:32', color: 'text-teal-400' },
        { name: 'New York', status: 'Open', time: '09:32', color: 'text-teal-400' },
        { name: 'Tokyo', status: 'Closed', time: '23:32', color: 'text-zinc-600' },
    ];
    return (
        <Card className="h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-zinc-400">Sessions</h3>
            </div>
            <div className="space-y-3 flex-grow overflow-y-auto custom-scrollbar">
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
export default ActiveSessionsWidget;
