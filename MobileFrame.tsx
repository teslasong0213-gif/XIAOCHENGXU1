import React, { useEffect, useState } from 'react';
import { Signal, Wifi, Battery } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  const [currentTime, setCurrentTime] = useState('09:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 md:p-6 text-neutral-900 selection:bg-yellow-200 selection:text-neutral-900 font-sans antialiased overflow-x-hidden relative">
      {/* Playful background blobs mimicking the light theme screenshots */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative items in desktop background */}
      <div className="hidden lg:block absolute left-12 top-1/4 max-w-xs space-y-4 pointer-events-none">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/25 border border-amber-400/40 text-amber-950 text-xs font-bold">
          ✨ 刘海条码打卡小程序
        </div>
        <h2 className="text-4xl font-black tracking-tight text-slate-850 leading-tight">
          刘海一扫
          <br />
          <span className="text-amber-500">
            生存状态
          </span>
          揭晓！
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          刚睡醒？挤地铁？在加班？或是汗流浃背地在进行学术答辩？你的刘海状态早已出卖了你，快来认领今天专属的刘海条码！
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {['#早八码', '#通勤码', '#加班码', '#约会码', '#摆烂码', '#答辩码'].map((tag) => (
            <span key={tag} className="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-1 rounded-full shadow-sm font-semibold">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="hidden lg:block absolute right-12 bottom-12 max-w-xs text-right space-y-1.5 pointer-events-none opacity-80">
        <div className="text-xs font-mono font-bold text-slate-400">BANGS BARCODE SYSTEM v2.0</div>
        <div className="text-xs font-semibold text-slate-400">© 2026 头油条码图鉴设计组</div>
      </div>

      {/* Main phone frame container */}
      <div 
        id="phone_container"
        className="relative w-full h-screen md:h-[840px] md:w-[390px] md:max-w-[390px] md:rounded-[48px] md:ring-[14px] md:ring-neutral-900 bg-white md:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col border border-slate-200"
      >
        {/* Dynamic Island / Camera hole for premium visual touch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-center pointer-events-none hidden md:flex">
          <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full ml-auto mr-4 border border-zinc-800" />
        </div>

        {/* Custom Status Bar (Light theme with dark symbols) */}
        <div className="h-10 w-full px-6 flex items-center justify-between text-xs font-bold bg-neutral-50/80 backdrop-blur-sm select-none z-40 shrink-0 text-neutral-800">
          <span className="font-bold tracking-tight">{currentTime}</span>
          <div className="flex items-center gap-1.5 pt-0.5">
            <span className="text-[10px] font-mono tracking-tight text-neutral-600">5G</span>
            <Signal className="w-3.5 h-3.5 text-neutral-800" />
            <Wifi className="w-3.5 h-3.5 text-neutral-800" />
            <div className="flex items-center gap-0.5">
              <span className="text-[9px] font-semibold text-neutral-800">88%</span>
              <Battery className="w-4 h-4 text-neutral-800 fill-neutral-800/20" />
            </div>
          </div>
        </div>

        {/* App body inside frame */}
        <div className="flex-1 w-full overflow-hidden relative flex flex-col bg-[#F6F6F6]">
          {children}
        </div>

        {/* iOS Home Indicator for detail styling */}
        <div className="h-4 w-full bg-neutral-50 flex items-center justify-center select-none z-10 shrink-0 border-t border-neutral-100">
          <div className="w-32 h-1 bg-neutral-300 rounded-full" />
        </div>
      </div>
    </div>
  );
}
