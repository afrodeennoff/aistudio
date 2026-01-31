
import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { useStore } from '../../../context/Store';

const JournalView = () => {
  const { journal, addJournal } = useStore();
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  const [editorContent, setEditorContent] = useState('');

  const activeEntry = journal.find(j => j.id === selectedEntry);

  const handleSave = () => {
    if (editorContent) {
        addJournal(editorContent, 'Session Log');
        setEditorContent('');
    }
  };

  return (
    <div className="h-full flex gap-6 p-6">
      {/* Sidebar List */}
      <div className="w-80 flex-shrink-0 flex flex-col gap-4">
         <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-white">Journal</h2>
            <button onClick={() => setSelectedEntry(null)} className="w-8 h-8 rounded-full bg-teal-500 text-black flex items-center justify-center hover:bg-teal-400 transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
         </div>
         <div className="flex-grow overflow-y-auto custom-scrollbar space-y-2">
            {journal.map(entry => (
               <div 
                  key={entry.id} 
                  onClick={() => setSelectedEntry(entry.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                     selectedEntry === entry.id 
                     ? 'bg-zinc-900 border-teal-500/50' 
                     : 'bg-zinc-900/30 border-white/5 hover:border-white/10'
                  }`}
               >
                  <div className="flex justify-between mb-2">
                     <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{entry.type}</span>
                     <span className="text-[10px] font-mono text-zinc-600">{new Date(entry.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-zinc-300 line-clamp-2">{entry.content}</p>
               </div>
            ))}
         </div>
      </div>

      {/* Editor Area */}
      <div className="flex-grow flex flex-col h-full">
         <Card className="flex-grow flex flex-col p-0 overflow-hidden bg-[#09090b]">
            {/* Toolbar */}
            <div className="p-3 border-b border-white/5 flex gap-2 bg-zinc-900/50">
               <button className="p-2 hover:bg-white/5 rounded text-zinc-400"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg></button>
               <div className="w-[1px] h-full bg-white/10 mx-1"></div>
               <button className="p-2 hover:bg-white/5 rounded text-zinc-400 font-bold">B</button>
               <button className="p-2 hover:bg-white/5 rounded text-zinc-400 italic">I</button>
               <button className="p-2 hover:bg-white/5 rounded text-zinc-400 underline">U</button>
               <div className="flex-grow"></div>
               <button className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 text-teal-400 text-[10px] font-bold uppercase tracking-wider rounded border border-teal-500/20 hover:bg-teal-500/20 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  Generate AI Insights
               </button>
            </div>
            
            {/* Content */}
            <div className="flex-grow p-8 overflow-y-auto relative">
               {selectedEntry ? (
                  <div className="prose prose-invert max-w-none">
                     <div className="text-xs text-zinc-500 font-mono mb-4">{new Date(activeEntry!.timestamp).toLocaleString()}</div>
                     <p className="text-sm leading-relaxed text-zinc-200">{activeEntry!.content}</p>
                     
                     {/* Simulated AI Analysis block appended to existing entries */}
                     <div className="mt-8 p-4 bg-teal-500/5 border border-teal-500/20 rounded-lg">
                        <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                           <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                           AI Analysis
                        </h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                           Sentiment detected: <span className="text-white">Focused but anxious</span>. The mention of "FOMO" correlates with your higher loss rate in the first 15 minutes of the session. Recommendation: Implement a 10-minute no-trade window after open.
                        </p>
                     </div>
                  </div>
               ) : (
                  <textarea 
                     value={editorContent}
                     onChange={(e) => setEditorContent(e.target.value)}
                     className="w-full h-full bg-transparent border-none focus:outline-none text-zinc-200 resize-none font-mono text-sm leading-relaxed placeholder:text-zinc-700"
                     placeholder="Start writing your session plan or review..."
                  ></textarea>
               )}
            </div>

            {/* Footer */}
            {!selectedEntry && (
               <div className="p-4 border-t border-white/5 flex justify-end">
                  <button onClick={handleSave} className="bg-white text-black px-6 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-zinc-200">Save Entry</button>
               </div>
            )}
         </Card>
      </div>
    </div>
  );
};

export default JournalView;
