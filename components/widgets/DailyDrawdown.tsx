
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';

const DailyDrawdown = () => (
  <Card className="h-full flex flex-col justify-center">
    <div className="flex justify-between items-start mb-4">
       <h3 className="text-sm font-medium text-zinc-400">Daily Drawdown Limit</h3>
    </div>
    <div className="relative pt-2">
       <div className="flex justify-between text-xs font-bold text-zinc-500 mb-2">
          <span>Current: -$1,200</span>
          <span>Max: -$3,000</span>
       </div>
       <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
             initial={{ width: 0 }}
             animate={{ width: '40%' }}
             className="h-full bg-teal-500"
          />
       </div>
       <div className="mt-4 text-[10px] text-zinc-500 text-center">
          You have <span className="text-white font-bold">$1,800</span> remaining risk allowance.
       </div>
    </div>
  </Card>
);
export default DailyDrawdown;
