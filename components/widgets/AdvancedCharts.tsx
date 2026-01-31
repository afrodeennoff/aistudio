
import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, 
  CartesianGrid, Brush, ReferenceLine 
} from 'recharts';
import { Card } from '../ui/Card';

const ChartWrapper = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <Card className="p-0 border-white/[0.04] bg-[#080808]/40 overflow-hidden">
    <div className="px-5 py-4 border-b border-white/[0.05] flex justify-between items-center bg-[#0a0a0a]/80 backdrop-blur-md flex-shrink-0">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">{title}</h3>
        <span className="text-[8px] text-zinc-600 font-mono tracking-widest uppercase">INTERACTIVE_AUDIT_ENABLED</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_#2dd4bf] animate-pulse"></div>
        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Live</span>
      </div>
    </div>
    <div className="flex-grow w-full relative min-h-0 overflow-hidden px-4 py-4">
      <div className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </div>
  </Card>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0c0c0e]/95 backdrop-blur-xl border border-white/10 p-3 rounded-xl shadow-2xl ring-1 ring-teal-500/20">
        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5 border-b border-white/5 pb-1">Point Audit: {label}</p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-6">
              <span className="text-[11px] font-medium text-zinc-300">{entry.name}:</span>
              <span className={`text-[12px] font-mono font-bold ${entry.value >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {entry.value >= 0 ? '+' : ''}{entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const mockTimeData = Array.from({length: 40}, (_, i) => ({ 
  time: `S-${i+1}`, 
  equity: 1000 + (Math.sin(i * 0.3) * 200) + (i * 25), 
  pnl: (Math.sin(i * 0.5) * 150) + (Math.random() * 50) 
}));

export const PnlChart = () => (
    <ChartWrapper title="Realized PnL Flow">
        <AreaChart data={mockTimeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
             <defs>
                <linearGradient id="pnlGlow" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.15}/>
                   <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                </linearGradient>
             </defs>
             <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
             <XAxis dataKey="time" hide />
             <YAxis hide domain={['auto', 'auto']} />
             <Tooltip content={<CustomTooltip />} />
             <ReferenceLine y={0} stroke="#ffffff10" strokeDasharray="3 3" />
             <Area type="monotone" dataKey="pnl" name="Session PnL" stroke="#2dd4bf" strokeWidth={1.5} fill="url(#pnlGlow)" />
             <Brush 
                dataKey="time" 
                height={20} 
                stroke="#1f2937" 
                fill="#050505" 
                gap={5}
                travellerWidth={8}
                className="brush-custom"
             />
        </AreaChart>
    </ChartWrapper>
);

export const EquityChart = () => (
    <ChartWrapper title="Growth Trajectory">
        <AreaChart data={mockTimeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
             <defs>
                <linearGradient id="equityGlow" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
             </defs>
             <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
             <XAxis dataKey="time" hide />
             <YAxis hide domain={['auto', 'auto']} />
             <Tooltip content={<CustomTooltip />} />
             <Area type="monotone" dataKey="equity" name="Equity Value" stroke="#3b82f6" strokeWidth={2} fill="url(#equityGlow)" />
             <Brush 
                dataKey="time" 
                height={20} 
                stroke="#1f2937" 
                fill="#050505" 
                gap={5}
                travellerWidth={8}
             />
        </AreaChart>
    </ChartWrapper>
);

export const WeekdayPnlChart = () => (
    <ChartWrapper title="Weekday Performance">
        <BarChart data={[
          {n:'MON',v:1200, avg: 850},
          {n:'TUE',v:-400, avg: 720},
          {n:'WED',v:2100, avg: 900},
          {n:'THU',v:500, avg: 600},
          {n:'FRI',v:1500, avg: 780}
        ]}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis dataKey="n" stroke="#3f3f46" fontSize={8} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="v" name="Individual" fill="#2dd4bf" radius={[2,2,0,0]} />
            <Bar dataKey="avg" name="Group Median" fill="#18181b" radius={[2,2,0,0]} />
        </BarChart>
    </ChartWrapper>
);

export const TimeOfDayChart = () => (
    <ChartWrapper title="Session Timing">
        <BarChart data={[
          {n:'08:00',v:350},
          {n:'09:00',v:920},
          {n:'10:00',v:1200},
          {n:'11:00',v:-150},
          {n:'12:00',v:420}
        ]}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis dataKey="n" stroke="#3f3f46" fontSize={8} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="v" name="PnL" fill="#10b981" radius={[2,2,0,0]} />
        </BarChart>
    </ChartWrapper>
);

export const DailyTickTarget = () => (
    <Card className="p-8 border-white/[0.04] justify-center items-center flex flex-col bg-[#080808]/60">
        <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-600 mb-6">Execution Objective</div>
        <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" className="stroke-zinc-900" strokeWidth="6" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" className="stroke-teal-500" 
                  strokeWidth="6" strokeDasharray="283" strokeDashoffset="45" 
                  strokeLinecap="round" 
                  style={{ filter: 'drop-shadow(0 0 8px #2dd4bf50)' }}
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-mono font-bold text-white tracking-tighter">84.2%</span>
                <span className="text-[8px] font-bold text-teal-500 uppercase tracking-widest mt-1">Consistency</span>
            </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-8 w-full">
            <div className="text-center">
                <p className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Target</p>
                <p className="text-sm font-mono font-bold text-zinc-300">95.0%</p>
            </div>
            <div className="text-center">
                <p className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Variance</p>
                <p className="text-sm font-mono font-bold text-rose-500">-10.8%</p>
            </div>
        </div>
    </Card>
);

export const TimeInPositionChart = WeekdayPnlChart;
export const PnlBySideChart = WeekdayPnlChart;
export const TickDistribution = WeekdayPnlChart;
export const CommissionsPnl = WeekdayPnlChart;
export const TimeRangePerformance = WeekdayPnlChart;
export const TradeDistribution = WeekdayPnlChart;
