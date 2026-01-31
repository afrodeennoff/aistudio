import React from 'react';
import { Card } from '../ui/Card';

export const MonthlyGoalWidget = () => (
    <Card className="px-4 py-2 border-white/[0.04] justify-center">
        <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col min-w-0">
                <h3 className="text-[9px] uppercase font-bold text-zinc-500 tracking-[0.15em] truncate mb-0.5">Monthly Goal</h3>
                <div className="text-lg font-mono font-bold text-white tracking-tight truncate leading-none">
                    $14,250 <span className="text-zinc-600 text-[11px] font-normal">/ 25k</span>
                </div>
            </div>
            <div className="relative w-10 h-10 flex-shrink-0">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-zinc-900" strokeWidth="3" />
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-teal-500" strokeWidth="3" strokeDasharray="100" strokeDashoffset="43" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-teal-400">57%</div>
            </div>
        </div>
    </Card>
);