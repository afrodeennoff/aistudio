import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';
import { useStore } from '../../context/Store';

const QuickJournalWidget = () => {
    const { addJournal } = useStore();
    const [note, setNote] = useState('');
    const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [activeTags, setActiveTags] = useState<string[]>([]);

    const tags = ['#fomo', '#discipline', '#execution', '#mistake', '#A-setup'];

    const handleSave = async () => {
        if (!note.trim() && activeTags.length === 0) return;
        
        setStatus('saving');
        const content = `${note} ${activeTags.join(' ')}`;
        await addJournal(content, 'Quick Note');
        
        setTimeout(() => {
            setStatus('saved');
            setNote('');
            setActiveTags([]);
            setTimeout(() => setStatus('idle'), 2000);
        }, 800);
    };

    const toggleTag = (tag: string) => {
        setActiveTags(prev => 
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    return (
        <Card className="h-full flex flex-col overflow-hidden bg-[#070708]/80">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400 flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-700"></div>
                    Quick Entry
                </h3>
                <div className={`text-[9px] font-mono font-bold tracking-widest ${status === 'saved' ? 'text-emerald-400' : 'text-zinc-600'}`}>
                    {status === 'saved' ? 'SYNCED' : 'READY'}
                </div>
            </div>
            
            <div className="relative flex-grow flex flex-col mb-4">
                <textarea 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full flex-grow bg-zinc-900/40 border border-white/5 rounded-2xl p-4 text-[12px] text-zinc-300 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/30 focus:bg-zinc-900/60 transition-all font-mono custom-scrollbar resize-none"
                    placeholder="Log session notes or psychological drift..."
                ></textarea>
                
                <AnimatePresence>
                    {status === 'saved' && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center bg-[#09090b]/95 backdrop-blur-md rounded-2xl z-10 border border-emerald-500/20"
                        >
                            <motion.div 
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="flex flex-col items-center gap-3"
                            >
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </div>
                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.3em]">Entry Secured</span>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="space-y-4">
                <div className="flex gap-2 flex-wrap">
                    {tags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-2.5 py-1 rounded-md text-[9px] font-bold transition-all border font-mono ${
                                activeTags.includes(tag) 
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' 
                                : 'bg-zinc-900/60 text-zinc-500 border-white/5 hover:border-white/20 hover:text-zinc-300'
                            }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
                
                <button 
                    onClick={handleSave}
                    disabled={status === 'saving' || (!note && activeTags.length === 0)}
                    className="w-full bg-white text-black text-[11px] font-bold uppercase tracking-[0.25em] py-3.5 rounded-xl hover:bg-zinc-200 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-[0_0_30px_-10px_rgba(255,255,255,0.2)] active:scale-[0.98]"
                >
                    {status === 'saving' ? 'Processing...' : 'Secure Entry'}
                </button>
            </div>
        </Card>
    );
};
export default QuickJournalWidget;