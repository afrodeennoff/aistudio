
import React from 'react';
import { Card } from '../ui/Card';

const NewsFeedWidget = () => {
    const news = [
        { time: '2m', title: 'Fed Chair Powell to speak at 14:00 EST', impact: 'High' },
        { time: '15m', title: 'US CPI Data comes in lower than expected', impact: 'High' },
        { time: '1h', title: 'Tech sector sees minor correction pre-market', impact: 'Low' },
    ];
    return (
        <Card className="h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-zinc-400">Market Intel</h3>
            </div>
            <div className="space-y-4 flex-grow overflow-y-auto custom-scrollbar">
                {news.map((n, i) => (
                    <div key={i} className="flex gap-3 group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors -mx-2">
                        <div className="flex flex-col items-center gap-1 min-w-[30px] pt-1">
                            <span className="text-[9px] text-zinc-500 font-mono">{n.time}</span>
                            <div className={`w-0.5 h-full ${n.impact === 'High' ? 'bg-red-500/50' : 'bg-zinc-800'} rounded-full`}></div>
                        </div>
                        <div>
                            <p className="text-xs text-zinc-300 font-medium group-hover:text-teal-400 transition-colors leading-snug line-clamp-2">{n.title}</p>
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${n.impact === 'High' ? 'text-red-400' : 'text-zinc-600'}`}>{n.impact} Impact</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    )
}
export default NewsFeedWidget;
