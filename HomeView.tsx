import React from 'react';
import { motion } from 'motion/react';
import { Scan, Sparkles, BookOpen, Crown, ChevronRight, CornerDownRight, Heart } from 'lucide-react';
import { BangsCode, UserCollection } from '../types';
import { BANGS_CODES } from '../data';

interface HomeViewProps {
  collection: UserCollection;
  onNavigate: (view: 'scan' | 'album') => void;
}

export function HomeView({ collection, onNavigate }: HomeViewProps) {
  const collectedCount = collection.collectedKeys.length;
  const isCompleted = collectedCount === BANGS_CODES.length;

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F6F6] text-neutral-900 overflow-y-auto overflow-x-hidden relative scrollbar-none select-none">
      
      {/* Dynamic cartoon blobs & decorative stars */}
      <div className="absolute top-10 right-4 w-12 h-12 bg-yellow-300 rounded-full border-2 border-neutral-800 flex items-center justify-center text-xs rotate-12 shadow-sm">
        💥 极富
      </div>
      <div className="absolute left-6 top-[28rem] w-14 h-6 bg-pink-300 rounded-full border-2 border-neutral-800 flex items-center justify-center text-[9px] font-black -rotate-12 shadow-xs">
        清爽BUFF
      </div>

      <div className="space-y-5 pt-2 relative z-10">
        
        {/* Top brand header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 bg-white border-2 border-neutral-800 px-3 py-1 rounded-full text-[10px] font-black text-neutral-800 shadow-xs">
            <Sparkles className="w-3 h-3 text-amber-500 fill-amber-300" />
            <span>头油生存状态大测试 v2.0</span>
          </div>
          <span className="text-[10px] font-bold text-neutral-400">99,842人已参与</span>
        </div>

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2.5"
        >
          <h1 className="text-3xl font-black tracking-tight text-neutral-900 leading-tight">
            刘海一扫 <br />
            <span className="bg-amber-400 border-2 border-neutral-900 px-2.5 py-0.5 rounded-xl shadow-[3px_3px_0px_#262626] inline-block mt-1 transform -rotate-1">
              生存状态
            </span> 揭晓！
          </h1>

          <p className="text-neutral-500 text-xs font-medium leading-relaxed max-w-xs">
            你的刘海，早已出卖了你今天的打状态 🤫<br />
            刚睡醒？疯狂加班？还是汗流浃背地学术答辩中？
          </p>
        </motion.div>

        {/* Collection progress tracker card styled like a playful physical album */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white border-2 border-neutral-900 rounded-3xl p-4.5 space-y-4 shadow-[4px_4px_0px_#262626] relative overflow-hidden"
        >
          {/* Aesthetic grid paper pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:16px_16px] opacity-15 pointer-events-none" />

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-amber-400 border border-neutral-950 flex items-center justify-center text-neutral-950 shadow-xs">
                <Crown className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-sm font-black text-neutral-900">集码进度册</h3>
                <p className="text-[10px] text-amber-600 font-bold">集齐 6 种解锁限定清爽buff！</p>
              </div>
            </div>
            
            <div className="text-right flex items-baseline gap-1 bg-[#F6F6F6] border-2 border-neutral-800 px-3 py-1 rounded-2xl">
              <span className="text-lg font-black text-neutral-900">
                {collectedCount}
              </span>
              <span className="text-xs text-neutral-500 font-bold">/ 6</span>
            </div>
          </div>

          {/* Yellow styled progress bar resembling the mockup */}
          <div className="w-full h-4 bg-[#F6F6F6] border-2 border-neutral-900 rounded-full overflow-hidden p-0.5 relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(collectedCount / 6) * 100}%` }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="h-full rounded-full bg-amber-400 border border-neutral-900"
            />
          </div>

          {/* Mini preview grid */}
          <div className="grid grid-cols-6 gap-2 pt-1 relative z-10">
            {BANGS_CODES.map((code) => {
              const hasCode = collection.collectedKeys.includes(code.key);
              return (
                <div 
                  key={code.key}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center border-2 transition-all relative ${
                    hasCode 
                      ? 'bg-amber-100/50 border-neutral-900 shadow-xs' 
                      : 'bg-[#F6F6F6] border-neutral-200 text-neutral-400'
                  }`}
                  title={code.name}
                >
                  <span className={`text-xl ${hasCode ? 'opacity-100 rotate-0 scale-110' : 'opacity-25 grayscale scale-95'}`}>
                    {code.emoji}
                  </span>
                  
                  {/* Small checkbox status */}
                  {hasCode && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border border-neutral-950 flex items-center justify-center text-[6px] font-black text-white">
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {isCompleted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1 }}
              className="bg-emerald-500 border-2 border-neutral-800 rounded-2xl p-2.5 text-center text-xs text-white font-black flex items-center justify-center gap-1.5"
            >
              🎉 已集齐全部刘海码！解锁终极「清爽buff霸主」勋章！
            </motion.div>
          ) : (
            <div className="text-[10px] text-neutral-400 font-bold text-center mt-1">
              * 打卡并收录不同的油头刘海形态，就能自动填充图鉴哦！
            </div>
          )}
        </motion.div>

        {/* Display interactive cards of bangs categories */}
        <div className="space-y-2">
          <div className="text-xs font-black text-neutral-400 tracking-wider flex items-center gap-1 px-1">
            <CornerDownRight className="w-3.5 h-3.5 text-neutral-400" />
            刘海生存标签指南：
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white border-2 border-neutral-200 rounded-2xl p-3 space-y-1 hover:border-amber-400 transition-all">
              <div className="flex items-center gap-1 bg-amber-100 text-amber-950 text-[10px] w-fit px-2 py-0.5 rounded-full font-bold">
                🥱 早八码
              </div>
              <p className="text-[10px] text-neutral-500 leading-relaxed">
                刚睡醒狂野蓬松，人到了工位但灵魂还在被窝游荡状态。
              </p>
            </div>
            
            <div className="bg-white border-2 border-neutral-200 rounded-2xl p-3 space-y-1 hover:border-amber-400 transition-all">
              <div className="flex items-center gap-1 bg-slate-100 text-slate-850 text-[10px] w-fit px-2 py-0.5 rounded-full font-bold">
                🕯️ 加班码
              </div>
              <p className="text-[10px] text-neutral-500 leading-relaxed">
                工位坐到深夜，头发已经提前下班并彻底结盟随风飘。
              </p>
            </div>
          </div>
        </div>

        {/* Playful prompt stickers */}
        <div className="bg-white border-2 border-neutral-200 rounded-3xl p-3.5 flex items-center gap-3">
          <div className="text-2xl animate-bounce">🧖‍♀️</div>
          <div className="space-y-0.5">
            <h4 className="text-xs font-black text-neutral-800">油得精彩 分享起来！</h4>
            <p className="text-[10px] text-neutral-400 font-bold">晒出你的实时油度，收获满天的赞和鼓励吧！</p>
          </div>
        </div>

      </div>

      {/* Primary Action Button Controls matching Screenshot 3 */}
      <div className="space-y-3 mt-6 pb-2 relative z-10">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('scan')}
          className="w-full py-4 rounded-3xl bg-[#FFD54F] hover:bg-[#FBC02D] border-3 border-neutral-900 text-neutral-900 font-black text-sm shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Scan className="w-5 h-5 text-neutral-950 stroke-[2.5]" />
          <span className="tracking-wide text-base">马上开始扫描识别</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('album')}
          className="w-full py-4.5 rounded-3xl bg-white border-2 border-neutral-950 text-neutral-900 font-black text-sm shadow-[4px_4px_0px_#e5e5e5] hover:bg-neutral-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <BookOpen className="w-4.5 h-4.5 text-neutral-800" />
          <span>查看我的集卡册 & 勋章</span>
          <ChevronRight className="w-4 h-4 ml-0.5 text-neutral-400 stroke-[2.5]" />
        </motion.button>
      </div>

    </div>
  );
}
