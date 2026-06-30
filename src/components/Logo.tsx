import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'inline';
}

export default function Logo({ className = '', size = 'md', variant = 'full' }: LogoProps) {
  if (variant === 'inline') {
    return (
      <div className={`flex items-center gap-2 select-none ${className}`} id="app-logo-inline">
        <div className="flex flex-col items-center">
          {/* Miniature Top Ribbon */}
          <div className="transform -rotate-1 skew-x-2 bg-gradient-to-r from-purple-700 to-fuchsia-600 px-2 py-0.5 shadow-sm rounded-sm">
            <span className="font-sans font-extrabold tracking-wider text-white text-[9px] uppercase">
              PATRONLARLA
            </span>
          </div>
          {/* Miniature Bottom Ribbon */}
          <div className="-mt-1 transform rotate-1 -skew-x-2 bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-0.5 shadow-sm rounded-sm">
            <span className="font-sans font-extrabold tracking-widest text-white text-[10px] uppercase">
              TÜRKİYE
            </span>
          </div>
        </div>
      </div>
    );
  }

  const scaleClass = {
    sm: 'scale-[0.6] my-[-10px]',
    md: 'scale-[0.8] my-[-5px]',
    lg: 'scale-100',
    xl: 'scale-125 my-4'
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center select-none ${scaleClass} ${className}`} id="app-logo-full">
      <div className="relative flex flex-col items-center">
        {/* Top Purple Ribbon Layer */}
        <div className="relative z-10 transform -rotate-1 skew-y-0.5 -skew-x-6 bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 px-8 py-2 shadow-[0_4px_10px_rgba(0,0,0,0.3)] border-b border-purple-500/30 rounded-[3px]">
          <span className="font-sans font-black tracking-wider text-white text-lg md:text-xl uppercase drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]">
            PATRONLARLA
          </span>
        </div>
        
        {/* Bottom Orange Ribbon Layer */}
        <div className="relative z-20 -mt-1.5 transform rotate-1 -skew-y-0.5 skew-x-6 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 px-10 py-2.5 shadow-[0_6px_15px_rgba(0,0,0,0.4)] border-t border-amber-300/30 rounded-[3px]">
          <span className="font-sans font-black tracking-widest text-white text-xl md:text-2xl uppercase drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)]">
            TÜRKİYE
          </span>
        </div>

        {/* Small folded back corner underneath (3D Ribbon Folding Effect) */}
        <div className="absolute -bottom-1 z-0 w-3/4 h-3 bg-gradient-to-br from-red-700 to-purple-950 transform rotate-1 skew-x-12 rounded-sm opacity-90 filter blur-[0.5px]"></div>
      </div>
    </div>
  );
}
