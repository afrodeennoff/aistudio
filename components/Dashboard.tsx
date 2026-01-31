
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as RGL from "react-grid-layout";
import _ from 'lodash';
import { useStore } from '../context/Store';

// --- Widget Imports ---
import * as Stats from './widgets/AdvancedStats';
import * as Charts from './widgets/AdvancedCharts';
import * as Functional from './widgets/FunctionalWidgets';
import * as Calendar from './widgets/CalendarWidget';
import { MonthlyGoalWidget } from './widgets/MonthlyGoalWidget';
import { BenchmarkWidget } from './widgets/BenchmarkWidget';
import QuickJournalWidget from './widgets/QuickJournalWidget';

// --- View Imports ---
import ImportView from './dashboard/views/ImportView';
import SettingsView from './dashboard/views/SettingsView';
import JournalView from './dashboard/views/JournalView';
import TradesView from './dashboard/views/TradesView';
import AnalyticsView from './dashboard/views/AnalyticsView';
import CalendarView from './dashboard/views/CalendarView';

const Responsive = (RGL as any).Responsive;
const WidthProvider = (RGL as any).WidthProvider;
const ResponsiveGridLayout = WidthProvider(Responsive);

// --- Configuration Types ---

type WidgetSize = 'tiny' | 'small' | 'small-long' | 'medium' | 'large' | 'extra-large';
type WidgetCategory = 'Chart' | 'Statistic' | 'Table' | 'Other';

interface WidgetDef {
  id: string;
  title: string;
  category: WidgetCategory;
  component: React.ReactNode;
  validSizes: WidgetSize[];
  defaultSize: WidgetSize;
}

interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  static?: boolean;
}

// --- Standardized Size Definitions ---
const DESKTOP_SIZE_MAP: Record<WidgetSize, { w: number, h: number }> = {
  'tiny':        { w: 3, h: 1 },
  'small':       { w: 3, h: 4 },
  'small-long':  { w: 6, h: 2 },
  'medium':      { w: 6, h: 4 },
  'large':       { w: 6, h: 8 },
  'extra-large': { w: 12, h: 8 },
};

const MOBILE_SIZE_MAP: Record<WidgetSize, { w: number, h: number }> = {
  'tiny':        { w: 12, h: 1 },
  'small':       { w: 12, h: 2 },
  'small-long':  { w: 12, h: 2 },
  'medium':      { w: 12, h: 4 },
  'large':       { w: 12, h: 6 },
  'extra-large': { w: 12, h: 6 },
};

// --- Widget Registry with Standardized Sizing ---
const WIDGET_DEFINITIONS: Record<string, WidgetDef> = {
  // Statistics
  'monthlyGoal': { id: 'monthlyGoal', title: 'Monthly Goal', category: 'Statistic', component: <MonthlyGoalWidget />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'cumulativePnl': { id: 'cumulativePnl', title: 'Realized PnL', category: 'Statistic', component: <Stats.CumulativePnl />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'tradePerformance': { id: 'tradePerformance', title: 'Win Rate', category: 'Statistic', component: <Stats.TradePerformance />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'profitFactor': { id: 'profitFactor', title: 'Profit Factor', category: 'Statistic', component: <Stats.ProfitFactor />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'winningStreak': { id: 'winningStreak', title: 'Max Streak', category: 'Statistic', component: <Stats.WinningStreak />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'averagePositionTime': { id: 'averagePositionTime', title: 'Avg Duration', category: 'Statistic', component: <Stats.AveragePositionTime />, validSizes: ['tiny'], defaultSize: 'tiny' },
  'expectancy': { id: 'expectancy', title: 'Expectancy', category: 'Statistic', component: <Stats.ExpectancyRatio />, validSizes: ['tiny'], defaultSize: 'tiny' },

  // Charts
  'pnlChart': { id: 'pnlChart', title: 'Cumulative P&L', category: 'Chart', component: <Charts.PnlChart />, validSizes: ['small', 'small-long', 'medium', 'large', 'extra-large'], defaultSize: 'medium' },
  'equityChart': { id: 'equityChart', title: 'Equity Curve', category: 'Chart', component: <Charts.EquityChart />, validSizes: ['small', 'small-long', 'medium', 'large', 'extra-large'], defaultSize: 'medium' },
  'weekdayPnlChart': { id: 'weekdayPnlChart', title: 'Weekday P&L', category: 'Chart', component: <Charts.WeekdayPnlChart />, validSizes: ['small', 'small-long', 'medium', 'large', 'extra-large'], defaultSize: 'medium' },
  'timeOfDayChart': { id: 'timeOfDayChart', title: 'Time of Day', category: 'Chart', component: <Charts.TimeOfDayChart />, validSizes: ['small', 'small-long', 'medium', 'large', 'extra-large'], defaultSize: 'medium' },
  
  // Tables
  'tradeTableReview': { id: 'tradeTableReview', title: 'Trade Review', category: 'Table', component: <Functional.TradeTableReview />, validSizes: ['large', 'extra-large'], defaultSize: 'extra-large' },
  'propFirm': { id: 'propFirm', title: 'Prop Firms', category: 'Table', component: <Functional.PropFirmOverview />, validSizes: ['large', 'extra-large'], defaultSize: 'large' },

  // Specialized
  'chatWidget': { id: 'chatWidget', title: 'AI Assistant', category: 'Other', component: <Functional.ChatWidget />, validSizes: ['large'], defaultSize: 'large' },
  'calendarWidget': { id: 'calendarWidget', title: 'Calendar', category: 'Other', component: <Calendar.CalendarWidget />, validSizes: ['large', 'extra-large'], defaultSize: 'large' },
  'benchmarkWidget': { id: 'benchmarkWidget', title: 'Peer Benchmark', category: 'Other', component: <BenchmarkWidget />, validSizes: ['medium', 'large'], defaultSize: 'medium' },
  'quickJournal': { id: 'quickJournal', title: 'Quick Journal', category: 'Other', component: <QuickJournalWidget />, validSizes: ['small', 'medium'], defaultSize: 'small' },
};

const INITIAL_LAYOUTS = {
  lg: [
    { i: 'monthlyGoal', x: 0, y: 0, w: 3, h: 1 },
    { i: 'cumulativePnl', x: 3, y: 0, w: 3, h: 1 },
    { i: 'tradePerformance', x: 6, y: 0, w: 3, h: 1 },
    { i: 'profitFactor', x: 9, y: 0, w: 3, h: 1 },
    { i: 'pnlChart', x: 0, y: 1, w: 6, h: 4 },
    { i: 'benchmarkWidget', x: 6, y: 1, w: 6, h: 4 },
    { i: 'equityChart', x: 0, y: 5, w: 6, h: 4 },
    { i: 'tradeTableReview', x: 0, y: 9, w: 12, h: 8 },
  ],
  sm: [
    { i: 'monthlyGoal', x: 0, y: 0, w: 12, h: 1 },
    { i: 'pnlChart', x: 0, y: 1, w: 12, h: 4 },
    { i: 'benchmarkWidget', x: 0, y: 5, w: 12, h: 4 },
  ]
};

const Dashboard: React.FC = () => {
  const { user, logout } = useStore();
  const [layouts, setLayouts] = useState<Record<string, LayoutItem[]>>(INITIAL_LAYOUTS);
  const [currentBreakpoint, setCurrentBreakpoint] = useState<string>('lg');
  const [isDraggable, setIsDraggable] = useState(false);
  const [isManagePanelOpen, setIsManagePanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [resizingId, setResizingId] = useState<string | null>(null);
  const [resizeDims, setResizeDims] = useState<{w: number, h: number} | null>(null);

  const [visibleWidgets, setVisibleWidgets] = useState<string[]>(() => {
    return INITIAL_LAYOUTS.lg.map(l => l.i);
  });

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsSidebarOpen(!mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const savedLayouts = localStorage.getItem('deltalytix_dashboard_layouts_v2');
    if (savedLayouts) {
      try {
        const parsed: any = JSON.parse(savedLayouts);
        if (parsed && parsed.lg) {
            setLayouts(parsed);
            setVisibleWidgets(parsed.lg.map((l: any) => l.i));
        }
      } catch (e) { console.error("Layout load fail", e); }
    }
  }, []);

  const onLayoutChange = (currentLayout: LayoutItem[], allLayouts: Record<string, LayoutItem[]>) => {
    setLayouts(allLayouts);
    localStorage.setItem('deltalytix_dashboard_layouts_v2', JSON.stringify(allLayouts));
  };

  const onBreakpointChange = (newBreakpoint: string) => {
    setCurrentBreakpoint(newBreakpoint);
  };

  const resetLayout = () => {
    setLayouts(INITIAL_LAYOUTS);
    setVisibleWidgets(INITIAL_LAYOUTS.lg.map(l => l.i));
    localStorage.setItem('deltalytix_dashboard_layouts_v2', JSON.stringify(INITIAL_LAYOUTS));
  };

  const addWidget = (key: string) => {
    if (visibleWidgets.includes(key)) return;
    const def = WIDGET_DEFINITIONS[key];
    const size = DESKTOP_SIZE_MAP[def.defaultSize];
    const mobileSize = MOBILE_SIZE_MAP[def.defaultSize];
    
    const newItem: LayoutItem = {
      i: key,
      x: 0,
      y: Infinity,
      w: size.w,
      h: size.h,
    };

    setLayouts(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(bp => {
            const isSmall = bp === 'sm' || bp === 'xs' || bp === 'xxs';
            const s = isSmall ? mobileSize : size;
            next[bp] = [...(next[bp] || []), { ...newItem, w: s.w, h: s.h }];
        });
        return next;
    });

    setVisibleWidgets(prev => [...prev, key]);
  };

  const removeWidget = (key: string) => {
    setLayouts(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(bp => {
            next[bp] = (next[bp] || []).filter(l => l.i !== key);
        });
        return next;
    });
    setVisibleWidgets(prev => prev.filter(k => k !== key));
  };

  const toggleWidget = (key: string) => {
    if (visibleWidgets.includes(key)) removeWidget(key);
    else addWidget(key);
  };
  
  const handleResizeStart = (_layout: any, _oldItem: any, newItem: any) => {
    setResizingId(newItem.i);
    setResizeDims({ w: newItem.w, h: newItem.h });
  };

  const handleResize = (_layout: any, _oldItem: any, newItem: any) => {
    setResizeDims({ w: newItem.w, h: newItem.h });
  };

  const handleResizeStop = () => {
    setResizingId(null);
    setResizeDims(null);
  };

  const groupedWidgets = useMemo(() => {
    const groups: Record<string, string[]> = {
      'Statistic': [],
      'Chart': [],
      'Table': [],
      'Other': []
    };
    Object.values(WIDGET_DEFINITIONS).forEach(def => {
      if (groups[def.category]) groups[def.category].push(def.id);
    });
    return groups;
  }, []);

  const menuGroups = [
    {
      title: 'Main',
      items: [
        { label: 'Overview', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
        { label: 'Trades', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
        { label: 'Journal', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
        { label: 'Analytics', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
        { label: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
      ]
    },
    {
      title: 'Operations',
      items: [
        { label: 'Import', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4' },
        { label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
      ]
    }
  ];

  const visibleLayoutItems = ((layouts[currentBreakpoint] as LayoutItem[]) || []).filter(l => visibleWidgets.includes(l.i));

  const renderContent = () => {
    switch(activeTab) {
        case 'Import': return <ImportView />;
        case 'Settings': return <SettingsView />;
        case 'Journal': return <JournalView />;
        case 'Trades': return <TradesView />;
        case 'Analytics': return <AnalyticsView />;
        case 'Calendar': return <CalendarView />;
        default: return (
            <ResponsiveGridLayout
                className="layout"
                layouts={layouts}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }} 
                rowHeight={65}
                isDraggable={isDraggable}
                isResizable={isDraggable}
                onLayoutChange={onLayoutChange}
                onBreakpointChange={onBreakpointChange}
                onResizeStart={handleResizeStart}
                onResize={handleResize}
                onResizeStop={handleResizeStop}
                margin={[12, 12]}
                containerPadding={[0, 0]}
                compactType="vertical"
                preventCollision={false}
                useCSSTransforms={true}
                resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
            >
                {visibleLayoutItems.map(item => {
                    const def = WIDGET_DEFINITIONS[item.i];
                    if (!def) return null;
                    const isResizing = resizingId === item.i;
                    
                    const isTiny = def.validSizes.includes('tiny') && def.validSizes.length === 1;
                    const isTable = def.category === 'Table';

                    const gridItemProps = { 
                      ...item, 
                      minW: isTiny ? 3 : (isTable ? 6 : 3), 
                      minH: isTiny ? 1 : 2,
                      maxW: isTiny ? 3 : 12,
                      maxH: isTiny ? 1 : 12,
                      isResizable: isDraggable && !isTiny
                    };

                    return (
                        <div key={item.i} className={`${isResizing ? "z-50 !transition-none ring-2 ring-teal-500 shadow-2xl" : ""} ${isDraggable ? "cursor-move ring-1 ring-teal-500/30 rounded-2xl" : ""}`} data-grid={gridItemProps}>
                            {def.component}
                            {isResizing && resizeDims && (
                                <div className="absolute inset-0 z-[60] flex items-center justify-center bg-[#09090b]/80 backdrop-blur-[2px] rounded-2xl pointer-events-none border border-teal-500/50">
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-4xl font-bold text-white tracking-tighter tabular-nums drop-shadow-2xl">
                                          {resizeDims.w} <span className="text-zinc-600 text-2xl">×</span> {resizeDims.h}
                                        </span>
                                        <span className="text-[8px] uppercase font-bold text-teal-500 tracking-[0.2em]">Grid Units</span>
                                    </div>
                                </div>
                            )}
                            {isDraggable && !isResizing && <div onClick={() => removeWidget(item.i)} className="absolute top-2 right-2 z-50 text-zinc-500 hover:text-red-500 bg-black/50 hover:bg-black/80 rounded-full p-1 w-6 h-6 flex items-center justify-center cursor-pointer transition-colors backdrop-blur-sm border border-white/10 group"><span className="group-hover:scale-110 transition-transform">✕</span></div>}
                        </div>
                    );
                })}
            </ResponsiveGridLayout>
        );
    }
  }

  return (
    <div className="flex h-screen bg-[#020202] text-zinc-300 overflow-hidden relative font-sans selection:bg-teal-500/30">
      <div className="fixed inset-0 grid-pattern pointer-events-none opacity-[0.03]"></div>

      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside 
        initial={false}
        animate={
            isMobile 
            ? { x: isSidebarOpen ? 0 : '-100%', width: 280 } 
            : { width: isSidebarOpen ? 260 : 80, x: 0 }
        }
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-[#030303] border-r border-white/5 flex flex-col z-50 flex-shrink-0 shadow-2xl fixed lg:relative h-full overflow-visible group/sidebar"
      >
         {!isMobile && (
            <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="absolute -right-3 top-8 w-6 h-6 bg-[#030303] border border-white/10 rounded-full flex items-center justify-center text-zinc-500 hover:text-teal-400 hover:border-teal-500/50 transition-colors z-50 shadow-lg"
            >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform duration-300 ${!isSidebarOpen ? 'rotate-180' : ''}`}>
                    <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
         )}

         <div className="flex flex-col h-full overflow-hidden w-full relative">
          
          <div className="h-24 flex items-center px-6 mb-2 relative flex-shrink-0">
             <div className={`flex items-center transition-all duration-300 ${!isSidebarOpen && !isMobile ? 'justify-center w-full' : 'gap-4'}`}>
                <div className="w-10 h-10 flex items-center justify-center text-teal-400 bg-teal-500/5 border border-teal-500/10 rounded-xl flex-shrink-0 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-teal-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <svg width="20" height="20" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10"><path d="M16 2L2 9V23L16 30L30 23V9L16 2Z" strokeLinejoin="round"/></svg>
                </div>
                {(isSidebarOpen || isMobile) && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col">
                        <span className="font-bold text-white tracking-tight whitespace-nowrap leading-none text-lg">Qunt Edge</span>
                        <span className="text-[9px] text-teal-500 font-mono uppercase tracking-widest mt-1">Terminal v2.4</span>
                    </motion.div>
                )}
             </div>
             
             {isMobile && (
                <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 text-zinc-500 hover:text-white rounded-lg ml-auto"
                >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
             )}
          </div>

          <nav className="flex-grow px-3 space-y-8 mt-4 overflow-y-auto no-scrollbar">
            {(Object.entries(menuGroups) as [string, any][]).map((groupEntry, groupIdx) => {
                const group = groupEntry[1];
                return (
                    <div key={groupIdx}>
                        {(isSidebarOpen || isMobile) && (
                            <div className="px-3 mb-2 text-[9px] font-bold uppercase tracking-widest text-zinc-600 animate-in fade-in slide-in-from-left-2 duration-300">
                                {group.title}
                            </div>
                        )}
                        <div className="space-y-1">
                            {group.items.map((item: any) => {
                                const isActive = activeTab === item.label;
                                return (
                                    <button 
                                        key={item.label} 
                                        onClick={() => { setActiveTab(item.label); if(isMobile) setIsSidebarOpen(false); }} 
                                        className={`
                                            w-full flex items-center gap-3 px-3 py-3 rounded-lg flex-shrink-0 transition-all duration-200 relative group/item
                                            ${isActive 
                                                ? 'bg-gradient-to-r from-teal-500/10 to-transparent text-white' 
                                                : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5'
                                            }
                                            ${!isSidebarOpen && !isMobile ? 'justify-center' : ''}
                                        `}
                                    >
                                        {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-teal-500 rounded-r-full shadow-[0_0_10px_#2dd4bf]"></div>}
                                        
                                        <svg className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-teal-400' : 'text-zinc-500 group-hover/item:text-zinc-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} /></svg>
                                        
                                        {(isSidebarOpen || isMobile) && (
                                            <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
                                        )}

                                        {!isSidebarOpen && !isMobile && (
                                            <div className="absolute left-full ml-4 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 group-hover/item:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl border border-white/10 transition-opacity">
                                                {item.label}
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
          </nav>

          <div className="mt-auto p-4 border-t border-white/5 flex-shrink-0 bg-[#020202]">
             <div className={`flex items-center gap-3 ${!isSidebarOpen && !isMobile ? 'justify-center' : ''}`}>
                 <div className="relative">
                    <div className="w-9 h-9 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-300 ring-1 ring-white/10 group-hover:ring-teal-500/30 transition-all flex-shrink-0">
                        {user?.name.charAt(0) || 'U'}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#020202] rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
                    </div>
                 </div>
                 
                 {(isSidebarOpen || isMobile) && (
                    <div className="flex flex-col overflow-hidden min-w-0">
                        <span className="text-xs font-bold text-white truncate">{user?.name || 'User'}</span>
                        <span className="text-[10px] text-zinc-500 truncate font-mono">ID: #8821-X</span>
                    </div>
                 )}

                 {(isSidebarOpen || isMobile) && (
                     <button onClick={logout} className="ml-auto p-1.5 text-zinc-600 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors">
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                     </button>
                 )}
             </div>
          </div>
         </div>
      </motion.aside>

      <main className="flex-grow flex flex-col min-w-0 overflow-hidden relative bg-[#020202]">
        <header className="h-16 border-b border-white/5 bg-[#020202]/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
           <div className="flex items-center gap-4">
                <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-zinc-500 hover:text-white lg:hidden">
                   <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                </button>
                <div className="flex items-baseline gap-3">
                    <h1 className="text-sm font-bold text-white tracking-wide uppercase">{activeTab}</h1>
                    <span className="text-[10px] text-zinc-600 font-mono hidden md:inline-block">/ SESSION: LONDON</span>
                </div>
           </div>
           <div className="flex items-center gap-3">
                {activeTab === 'Overview' && (
                    <>
                        <button onClick={() => setIsManagePanelOpen(true)} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded border border-zinc-800 hover:text-white transition-colors bg-zinc-900/50 hover:bg-zinc-800 flex items-center gap-2">
                           <span className="lg:hidden">+</span>
                           <span className="hidden lg:inline">+ Widgets</span>
                        </button>
                        <button 
                           onClick={() => setIsDraggable(!isDraggable)} 
                           className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded border transition-colors ${isDraggable ? 'bg-teal-500/20 text-teal-400 border-teal-500/50' : 'text-zinc-500 border-transparent hover:text-white'}`}
                        >
                            {isDraggable ? 'Save Layout' : 'Edit Layout'}
                        </button>
                    </>
                )}
           </div>
        </header>
        
        <div className="flex-grow relative flex overflow-hidden">
             <div className="flex-grow p-4 md:p-6 lg:p-8 max-w-[1920px] mx-auto w-full h-full overflow-y-auto custom-scrollbar">
                <AnimatePresence mode="wait">
                    {renderContent()}
                </AnimatePresence>
             </div>

            <AnimatePresence>
                {isManagePanelOpen && activeTab === 'Overview' && (
                    <motion.div 
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="w-full md:w-80 bg-[#0a0a0a]/95 backdrop-blur-xl border-l border-white/10 absolute right-0 top-0 bottom-0 z-50 flex flex-col shadow-2xl"
                    >
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#0a0a0a]">
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Add Widgets</h3>
                            <button onClick={() => setIsManagePanelOpen(false)} className="text-zinc-500 hover:text-white">✕</button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 custom-scrollbar">
                            <button onClick={resetLayout} className="w-full mb-6 py-3 border border-red-500/20 text-red-400 text-xs font-bold uppercase rounded hover:bg-red-500/10 transition-colors">Reset Layout</button>
                            
                            {(Object.entries(groupedWidgets) as [string, string[]][]).map(([category, widgetIds]) => (
                                <div key={category} className="mb-6">
                                    <div className="flex items-center gap-2 mb-3 pl-1">
                                        <div className={`w-1.5 h-1.5 rounded-full ${category === 'Chart' ? 'bg-teal-500' : category === 'Statistic' ? 'bg-purple-500' : 'bg-zinc-500'}`}></div>
                                        <h4 className="text-[10px] font-bold uppercase text-zinc-400 tracking-widest">{category}s</h4>
                                    </div>
                                    <div className="space-y-1">
                                        {widgetIds.map(id => {
                                            const def = WIDGET_DEFINITIONS[id];
                                            const isActive = visibleWidgets.includes(id);
                                            return (
                                                <div 
                                                    key={id} 
                                                    onClick={() => toggleWidget(id)}
                                                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all border ${isActive ? 'bg-zinc-900 border-teal-500/30' : 'bg-transparent border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                                                >
                                                    <span className={`text-xs font-medium ${isActive ? 'text-white' : 'text-zinc-500'}`}>{def.title}</span>
                                                    <div className={`w-3 h-3 rounded-full border ${isActive ? 'bg-teal-500 border-teal-500' : 'border-zinc-700'}`}></div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
