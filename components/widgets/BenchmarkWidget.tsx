
import React from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip 
} from 'recharts';
import { Card } from '../ui/Card';

const data = [
  { subject: 'Consistency', user: 82, community: 65, fullMark: 100 },
  { subject: 'Win Rate', user: 61, community: 48, fullMark: 100 },
  { subject: 'Risk Control', user: 95, community: 52, fullMark: 100 },
  { subject: 'Discipline', user: 88, community: 41, fullMark: 100 },
  { subject: 'Profit Factor', user: 74, community: 32, fullMark: 100 },
  { subject: 'Scalability', user: 45, community: 78, fullMark: 100 },
];

export const BenchmarkWidget = () => {
  return (
    <Card className="h-full border-white/[0.04] p-0 flex flex-col bg-[#050505]/80 overflow-hidden shadow-2xl">
      <div className="px-5 py-4 border-b border-white/[0.05] flex justify-between items-center bg-[#0a0a0a] flex-shrink-0">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Competitive Benchmark</h3>
          <span className="text-[8px] text-zinc-600 font-mono tracking-widest uppercase">AUDIT_POPULATION: 8,492_OPERATORS</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500/80"></span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase">You</span>
          </div>
          <div className="flex items-center gap-1.5 ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
            <span className="text-[9px] font-bold text-zinc-500 uppercase">Avg</span>
          </div>
        </div>
      </div>
      
      <div className="flex-grow p-4 min-h-[250px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#ffffff08" />
            <PolarAngleAxis 
                dataKey="subject" 
                tick={{ fill: '#71717a', fontSize: 9, fontWeight: 700 }} 
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
            <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0c0c0e', 
                  border: '1px solid #ffffff10', 
                  borderRadius: '12px', 
                  fontSize: '10px' 
                }} 
                itemStyle={{ padding: '0px' }}
            />
            <Radar
              name="Operator Performance"
              dataKey="user"
              stroke="#2dd4bf"
              fill="#2dd4bf"
              fillOpacity={0.3}
            />
            <Radar
              name="Community Median"
              dataKey="community"
              stroke="#52525b"
              fill="#3f3f46"
              fillOpacity={0.1}
            />
          </RadarChart>
        </ResponsiveContainer>
        
        {/* Overlay Overlay Labels */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between px-2">
            <div className="flex flex-col">
                <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Global Percentile</span>
                <span className="text-lg font-mono font-bold text-teal-400 leading-none">Top 4.2%</span>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Efficiency Rating</span>
                <span className="text-lg font-mono font-bold text-white leading-none">A+</span>
            </div>
        </div>
      </div>
    </Card>
  );
};
