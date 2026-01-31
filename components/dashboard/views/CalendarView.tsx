
import React from 'react';
import { CalendarWidget } from '../../widgets/CalendarWidget';

const CalendarView = () => {
  return (
    <div className="h-full p-6 flex flex-col">
       <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-1">Session Calendar</h2>
          <p className="text-sm text-zinc-500">Visualizing consistency and PnL distribution over time.</p>
       </div>
       <div className="flex-grow min-h-0">
          <CalendarWidget />
       </div>
    </div>
  );
};

export default CalendarView;
