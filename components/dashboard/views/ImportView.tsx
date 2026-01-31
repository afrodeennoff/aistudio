
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../ui/Card';

const ImportView = () => {
  const [step, setStep] = useState<'upload' | 'analyzing' | 'mapping' | 'success'>('upload');
  const [file, setFile] = useState<File | null>(null);

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) startAnalysis(droppedFile);
  };

  const startAnalysis = (f: File) => {
    setFile(f);
    setStep('analyzing');
    // Simulate AI processing
    setTimeout(() => setStep('mapping'), 2500);
  };

  const mappings = [
    { csv: 'Time', system: 'entryTime', confidence: 0.98 },
    { csv: 'Symbol', system: 'symbol', confidence: 0.99 },
    { csv: 'Side', system: 'side', confidence: 0.95 },
    { csv: 'Qty', system: 'quantity', confidence: 0.92 },
    { csv: 'Price', system: 'entryPrice', confidence: 0.88 },
    { csv: 'Profit', system: 'realizedPnL', confidence: 0.96 },
  ];

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Data Ingestion</h2>
        <p className="text-zinc-400 text-sm">Import execution logs from any broker. Our AI automatically maps schema.</p>
      </div>

      <AnimatePresence mode="wait">
        {step === 'upload' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="flex-grow flex flex-col justify-center"
          >
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              className="border-2 border-dashed border-zinc-800 rounded-3xl p-12 text-center hover:border-teal-500/50 hover:bg-zinc-900/50 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-zinc-500 group-hover:text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Drop CSV / PDF Statement</h3>
              <p className="text-zinc-500 text-sm mb-6">Support for Tradovate, Rithmic, IBKR, NinjaTrader</p>
              <button className="bg-white text-black px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                Browse Files
              </button>
            </div>
          </motion.div>
        )}

        {step === 'analyzing' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex-grow flex flex-col items-center justify-center"
          >
            <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-t-2 border-teal-500 rounded-full animate-spin"></div>
               <div className="absolute inset-3 border-r-2 border-zinc-700 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Analyzing Schema</h3>
            <p className="text-teal-400 text-xs font-mono uppercase tracking-widest animate-pulse">GPT-4 Vision Processing...</p>
            <div className="mt-8 text-xs text-zinc-600 font-mono space-y-1">
               <p>> Detecting delimiters...</p>
               <p>> Identifying timestamp format...</p>
               <p>> Normalizing currency symbols...</p>
            </div>
          </motion.div>
        )}

        {step === 'mapping' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="flex-grow"
          >
            <Card className="bg-[#09090b]">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-bold text-white">Field Mapping Review</h3>
                  <span className="text-[10px] bg-teal-500/10 text-teal-400 px-2 py-1 rounded border border-teal-500/20">High Confidence Match</span>
               </div>
               <div className="space-y-3 mb-8">
                  {mappings.map((m, i) => (
                     <div key={i} className="flex items-center gap-4 p-3 bg-zinc-900/50 rounded-lg border border-white/5">
                        <div className="w-1/3 text-xs text-zinc-400 font-mono">{m.csv}</div>
                        <div className="text-zinc-600">→</div>
                        <div className="w-1/3 flex items-center gap-2">
                           <span className="text-xs text-white font-bold bg-zinc-800 px-2 py-1 rounded">{m.system}</span>
                        </div>
                        <div className="w-1/3 text-right">
                           <span className="text-[10px] text-teal-500">{Math.floor(m.confidence * 100)}% Match</span>
                        </div>
                     </div>
                  ))}
               </div>
               <div className="flex justify-end gap-4">
                  <button onClick={() => setStep('upload')} className="text-xs font-bold text-zinc-500 hover:text-white px-4 py-2">Cancel</button>
                  <button onClick={() => setStep('success')} className="bg-teal-500 text-black px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-teal-400">
                     Confirm Import
                  </button>
               </div>
            </Card>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="flex-grow flex flex-col items-center justify-center text-center"
          >
             <div className="w-20 h-20 bg-teal-500/10 rounded-full flex items-center justify-center mb-6 border border-teal-500/20">
                <svg className="w-10 h-10 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">Import Complete</h2>
             <p className="text-zinc-400 mb-8">Successfully ingested 432 trades. Analytics updated.</p>
             <button onClick={() => setStep('upload')} className="bg-zinc-800 text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-zinc-700">
                Process Another File
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImportView;
