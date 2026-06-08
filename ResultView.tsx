import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RefreshCw, Share2, Award, ClipboardCheck, Sparkles, ChevronRight, BookOpen } from 'lucide-react';
import { BangsCode } from '../types';

interface ResultViewProps {
  code: BangsCode;
  capturedImg: string | null;
  onCollect: () => void;
  onScanAgain: () => void;
  onGoToAlbum: () => void;
}

export function ResultView({ code, capturedImg, onCollect, onScanAgain, onGoToAlbum }: ResultViewProps) {
  const [copied, setCopied] = useState(false);

  const handleMockShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F6F6] text-neutral-900 overflow-y-auto overflow-x-hidden relative scrollbar-none select-none">
      
      {/* Decorative Stars */}
      <div className="absolute top-24 right-4 w-9 h-9 bg-yellow-300 rounded-full border-2 border-neutral-900 flex items-center justify-center text-xs rotate-12 pointer-events-none shadow-sm">
        🌟
      </div>
      <div className="absolute bottom-28 left-4 w-7 h-7 bg-pink-300 rounded-full border-2 border-neutral-900 flex items-center justify-center text-[10px] -rotate-6 pointer-events-none shadow-xs">
        🔥
      </div>

      {/* Main card presentation */}
      <div className="space-y-4 pt-1 z-10">
        <div className="text-center space-y-1">
          <span className="text-[10px] uppercase font-black tracking-widest text-[#FBC02D] bg-yellow-50 px-2.5 py-0.5 rounded-full border border-yellow-200">
            📊 DISCOVERY ANALYSIS RATING
          </span>
          <h2 className="text-xl font-black text-neutral-900 leading-tight">
            🎉 成功捕获！你扫出了：<span className="bg-amber-100 border border-amber-300 text-amber-950 px-1.5 py-0.2 rounded-lg font-black">{code.name}</span>
          </h2>
        </div>

        {/* Playful Hand-Drawn physical Card representation matching screenshots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="relative w-full max-w-sm mx-auto rounded-[32px] border-3 border-neutral-900 bg-white p-4.5 shadow-[6px_6px_0px_#1a1a1a] overflow-hidden"
        >
          {/* Top header line */}
          <div className="flex justify-between items-center pb-2.5 border-b border-neutral-100">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider font-mono">
                Bangs State ID • Card 0{code.id}
              </span>
            </div>
            <span className="text-sm font-black">{code.emoji}</span>
          </div>

          {/* Captured crop image */}
          <div className="w-full h-40 rounded-2xl overflow-hidden relative border-2 border-neutral-900 mt-3 shrink-0">
            {capturedImg ? (
              <img 
                src={capturedImg} 
                alt="Captured hair state" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${code.gradient} opacity-20 flex items-center justify-center`}>
                <span className="text-4xl filter saturate-150">{code.emoji}</span>
              </div>
            )}
            
            {/* Gloss light strip indicator overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent h-12 p-2 flex items-end">
              <span className="text-[8px] font-mono text-white/90 tracking-tight flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                DETERMINATION VERIFICATION COMPLETE
              </span>
            </div>
            
            {/* Cartoon water status sticker in crop */}
            <div className="absolute top-2 right-2 bg-yellow-400 border border-neutral-9c0 text-[9px] font-black text-neutral-950 px-2.5 py-0.5 rounded-full select-none rotate-3 shadow-sm">
              即时摄影 📸
            </div>
          </div>

          {/* Core content block */}
          <div className="space-y-3 pt-3">
            <div className="flex justify-between items-baseline">
              <h4 className="text-xl font-black text-neutral-900 flex items-center gap-1">
                <span>{code.emoji}</span>
                <span>{code.name}</span>
              </h4>
              <span className="text-[9px] font-mono font-black text-neutral-400 tracking-wider">
                {code.key.toUpperCase()}
              </span>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {code.badges.map((badge, index) => (
                <span 
                  key={badge} 
                  className={`text-[9px] font-black px-2.5 py-0.5 rounded-lg border ${
                    index === 0 
                      ? 'bg-amber-100 border-amber-300 text-amber-955' 
                      : 'bg-[#F6F6F6] border-neutral-200 text-neutral-600'
                  }`}
                >
                  #{badge}
                </span>
              ))}
            </div>

            {/* Detailed descriptions */}
            <p className="text-xs text-neutral-500 leading-relaxed font-bold pt-1.5 border-t border-neutral-100">
              📌 {code.description}
            </p>

            <div className="p-3 rounded-2xl bg-amber-50/55 border border-amber-200/80 text-[10px] text-amber-950 space-y-0.5 font-bold">
              <span className="text-[10px] text-amber-600 font-black">今日特写：</span>
              <p className="italic leading-relaxed">"{code.statusText}"</p>
            </div>

          </div>

          {/* Barcode section on bottom resembling actual screenshot printed strip */}
          <div className="mt-4 pt-3 border-t-2 border-dashed border-neutral-200 flex items-end justify-between">
            <div className="space-y-0.5 text-left">
              <span className="block text-[8px] font-mono text-neutral-300 tracking-widest font-bold uppercase leading-none">
                BANGS REGISTRATION RATING
              </span>
              <span className="text-[9px] font-mono font-black text-neutral-500 leading-none">
                VERIFIED NO. {Math.floor(Math.random() * 89999) + 10000}
              </span>
            </div>

            {/* Cute mini hand drawn barcode block */}
            <div className="flex flex-col items-end gap-1 font-mono tracking-tight text-neutral-400 text-[6px]">
              <div className="flex gap-[1.5px] h-5 items-center bg-white border border-neutral-100 p-0.5 rounded">
                {[1, 2, 0.5, 3, 1, 1.5, 0.5, 2.5, 1, 3, 0.5, 1.5, 2.5, 0.5, 1].map((width, idx) => (
                  <div key={idx} className="bg-neutral-900 h-full" style={{ width: `${width}px` }} />
                ))}
              </div>
              <span className="scale-90 font-bold text-[7px] text-neutral-400">STATE_BANGS_CODE</span>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Action triggers bottom bar */}
      <div className="space-y-3 mt-6 pb-2 z-20">
        
        {/* Core Store to collection button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onCollect}
          className="w-full py-4 rounded-3xl bg-[#FFD54F] hover:bg-[#FBC02D] border-3 border-neutral-900 text-neutral-900 font-black text-sm shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Award className="w-5 h-5 text-neutral-800 stroke-[2.5]" />
          <span>存入集码册 并 查看进度</span>
        </motion.button>

        {/* Share and Scan over side triggers */}
        <div className="grid grid-cols-2 gap-3.5">
          <button
            onClick={onScanAgain}
            className="py-3 rounded-2xl bg-white border-2 border-neutral-800 text-xs text-neutral-700 font-black shadow-xs hover:bg-neutral-50 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>重新扫描</span>
          </button>

          <button
            onClick={handleMockShare}
            className={`py-3 rounded-2xl border-2 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              copied 
                ? 'bg-emerald-500 border-emerald-600 text-white shadow-xs' 
                : 'bg-white border-neutral-800 text-neutral-700 shadow-xs hover:bg-neutral-50'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>海报已生成!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>生成分享图包</span>
              </>
            )}
          </button>
        </div>

        <button 
          onClick={onGoToAlbum}
          className="w-full text-center text-xs text-neutral-400 hover:text-neutral-600 font-bold py-1.5 transition-colors flex items-center justify-center gap-1 cursor-pointer"
        >
          <span>不保存直接去卡册</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
