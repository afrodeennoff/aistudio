
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';

const MarketSentimentWidget = () => (
  <Card className="h-full flex flex-col">
     <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Sentiment</h3>
       <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">AI Derived</span>
    </div>
    <div className="flex-grow flex items-center justify-center py-2">
        <div className="relative w-32 h-16 overflow-hidden scale-90">
             <div className="absolute top-0 left-0 w-full h-full bg-zinc-800 rounded-t-full"></div>
             <div className="w-full h-full bg-zinc-800 rounded-t-full relative overflow-hidden">
                 <motion.div 
                    initial={{ rotate: -90 }}
                    animate={{ rotate: 45 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full h-full bg-gradient-to-r from-red-500 via-yellow-500 to-teal-500 origin-bottom"
                 />
             </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-24 h-24 bg-[#030303] rounded-full flex items-center justify-center border-4 border-[#030303] z-10">
                  <span className="text-lg font-bold text-white -mt-6">Bullish</span>
              </div>
        </div>
    </div>
  </Card>
);
export default MarketSentimentWidget;
