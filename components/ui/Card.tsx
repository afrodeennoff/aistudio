import React from 'react';

export const Card = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`group bg-[#09090b]/60 backdrop-blur-md border border-white/[0.05] rounded-xl relative overflow-hidden transition-all duration-300 hover:border-teal-500/20 h-full w-full flex flex-col ${className}`}>
    {/* Minimalist Scanning Line */}
    <div className="absolute top-0 left-0 w-full h-[1px] bg-teal-500/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20"></div>
    {children}
  </div>
);