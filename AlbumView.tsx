import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Lock, HelpCircle, X, Share2, Sparkles, RefreshCw, Star, Info, Crown, ChevronRight, Check } from 'lucide-react';
import { BangsCode, UserCollection } from '../types';
import { BANGS_CODES } from '../data';

interface AlbumViewProps {
  collection: UserCollection;
  onNavigateHome: () => void;
  onNavigateToScan: () => void;
  onResetCollection: () => void;
  onSimulateTrade: (key: string) => void;
}

export function AlbumView({ collection, onNavigateHome, onNavigateToScan, onResetCollection, onSimulateTrade }: AlbumViewProps) {
  const [selectedCard, setSelectedCard] = useState<BangsCode | null>(null);
  const [showCelebrate, setShowCelebrate] = useState(true);

  const collectedCount = collection.collectedKeys.length;
  const isCompleted = collectedCount === BANGS_CODES.length;

  // Clues to unlock locked cards to help the user solve the puzzle!
  const getClueText = (key: string) => {
    switch(key) {
      case 'morning_code': return '刚起床，蓬松狂野但没洗头 (中等干爽)';
      case 'commute_code': return '整齐通勤，出油率在30%以下，梳理高整齐度';
      case 'overtime_code': return '疯狂加班出油爆表 (油脂调至70%+ 即可捕获)';
      case 'date_code': return '精致男女，极低油感 (0~20%) 且蓬松空气感max';
      case 'weekend_code': return '彻底封印！刘海厚度/发量降到15%以下';
      case 'defense_code': return '学术厚重刘海，出油正常偏多 (汗流浃背 40~75%)';
      default: return '切换在参数调整模式测试扫码属性';
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F6F6] text-neutral-900 overflow-y-auto overflow-x-hidden relative scrollbar-none select-none">
      
      {/* Decorative stars */}
      <div className="absolute top-20 left-4 w-7 h-7 bg-yellow-300 rounded-full border-2 border-neutral-850 flex items-center justify-center text-xs rotate-6 pointer-events-none">
        ⭐
      </div>
      <div className="absolute bottom-24 right-4 w-10 h-10 bg-amber-400 rounded-full border-2 border-neutral-850 flex items-center justify-center text-[10px] -rotate-12 pointer-events-none">
        PRO
      </div>

      {/* Album content */}
      <div className="space-y-4 pt-1">
        
        {/* Custom cute Header */}
        <div className="text-center space-y-1 relative">
          <div className="inline-flex items-center gap-1 bg-white border border-neutral-350 px-2.5 py-0.5 rounded-full text-[9px] font-bold text-neutral-500 shadow-xs">
            ✨ 我的刘海打卡历史图鉴
          </div>
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight leading-none pt-1">
            刘海集码进度册
          </h2>
          <p className="text-[10px] text-neutral-400 font-bold tracking-wider">
            收集不同状态的刘海码，解锁终极清爽达人称号！
          </p>
        </div>

        {/* Progress indicator card with yellow theme */}
        <div className="bg-white border-2 border-neutral-900 rounded-3xl p-4 space-y-3 relative overflow-hidden shadow-sm">
          {/* Subtle grid bg */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f2f2f2_1px,transparent_1px),linear-gradient(to_bottom,#f2f2f2_1px,transparent_1px)] bg-[size:12px_12px] opacity-20 pointer-events-none" />

          <div className="flex items-center justify-between text-xs font-bold relative z-10">
            <span className="flex items-center gap-1.5 text-neutral-800">
              <Award className="w-5 h-5 text-amber-500 stroke-[2.5]" />
              当前等级：{isCompleted ? '👑 黄金刘海霸主' : '🌱 见习刘海护卫员'}
            </span>
            <span className="text-amber-500 font-black text-sm bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-300 font-mono">
              {collectedCount} / 6
            </span>
          </div>

          <div className="w-full h-3 bg-[#F6F6F6] border-2 border-neutral-900 rounded-full overflow-hidden p-0.5 relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(collectedCount / 6) * 100}%` }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-full bg-amber-400 border border-neutral-900"
            />
          </div>

          <p className="text-[10px] text-neutral-500 font-medium text-center relative z-10 leading-normal">
            {isCompleted 
              ? '🎉 太强了！六种极端状态发丝已打卡集齐，获得清爽BUFF！' 
              : `还需额外收集解锁 ${6 - collectedCount} 个刘海码获取 100% 勋章！`
            }
          </p>
        </div>

        {/* 6 Grid items display styled like retro game cards */}
        <div className="grid grid-cols-2 gap-3.5">
          {BANGS_CODES.map((code) => {
            const hasCode = collection.collectedKeys.includes(code.key);
            
            return (
              <motion.div
                key={code.key}
                whileHover={hasCode ? { scale: 1.02 } : {}}
                whileTap={hasCode ? { scale: 0.98 } : {}}
                onClick={() => hasCode && setSelectedCard(code)}
                className={`relative aspect-[3/4] rounded-2xl p-0.5 border-2 cursor-pointer select-none transition-all overflow-hidden ${
                  hasCode 
                    ? 'border-neutral-900 bg-white shadow-[3px_3px_0px_#262626] hover:translate-x-[1px] hover:translate-y-[1px]' 
                    : 'border-neutral-200 bg-neutral-100/60'
                }`}
              >
                <div className="p-3.5 h-full flex flex-col justify-between text-left">
                  
                  {/* Card ID & Emoji slot */}
                  <div className="flex justify-between items-center pb-1">
                    <span className="text-[9px] font-mono font-black text-neutral-400 tracking-wider">
                      码-0{code.id}
                    </span>
                    {hasCode ? (
                      <span className="text-xl filter drop-shadow-sm select-none">{code.emoji}</span>
                    ) : (
                      <div className="w-4.5 h-4.5 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-400">
                        <Lock className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </div>

                  {/* Card Title & Snippet info */}
                  {hasCode ? (
                    <div className="space-y-1">
                      <h3 className="text-sm font-black text-neutral-900 flex items-center gap-1">
                        {code.name}
                        {/* Little check indicator */}
                        <div className="w-3 h-3 bg-emerald-500 rounded-full border border-neutral-950 flex items-center justify-center text-[7px] text-white">
                          ✓
                        </div>
                      </h3>
                      <p className="text-[9px] text-neutral-500 leading-normal line-clamp-2">
                        {code.description}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1 py-1">
                      <div className="w-6.5 h-6.5 rounded-full border-2 border-dashed border-neutral-300 flex items-center justify-center text-xs font-bold text-neutral-400">
                        ?
                      </div>
                      <h3 className="text-xs font-bold text-neutral-400">
                        待解锁刘海码
                      </h3>
                    </div>
                  )}

                  {/* Card bottom: status or clues */}
                  {hasCode ? (
                    <div className="border-t border-neutral-100 pt-2 shrink-0 flex items-center justify-between text-[9px] text-neutral-400 font-bold">
                      <span className="text-[8px] bg-amber-400/20 text-amber-800 border border-amber-300 px-1.5 py-0.2 rounded-md font-bold scale-90">
                        已收藏
                      </span>
                      <span className="text-[9px] text-amber-500 hover:underline">
                        查看详情 &gt;
                      </span>
                    </div>
                  ) : (
                    <div className="border-t border-neutral-200/50 pt-2 shrink-0 flex flex-col gap-0.5">
                      <span className="text-[8px] font-black text-neutral-400 tracking-wide">线索建议：</span>
                      <span className="text-[8px] text-neutral-500 font-semibold truncate leading-tight">
                        {getClueText(code.key)}
                      </span>
                    </div>
                  )}

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Pop-up: Ultimate celebration (when completed 6 codes) and showing master seal */}
      <AnimatePresence>
        {isCompleted && showCelebrate && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-neutral-950/90 flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.85, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring' }}
              className="bg-white border-3 border-neutral-900 rounded-[32px] p-6 space-y-5 max-w-xs mx-auto shadow-[8px_8px_0px_#1a1a1a]"
            >
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                {/* Yellow spinning circle */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-3 border-dashed border-amber-400"
                />
                <div className="absolute inset-2 bg-amber-400 rounded-full border-2 border-neutral-900 flex items-center justify-center p-1.5 shadow-md">
                  <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center p-1 text-center">
                    <Star className="w-8 h-8 text-amber-500 fill-amber-400 mb-0.5" />
                    <span className="text-[9px] font-black tracking-widest text-neutral-900">MASTER</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-center">
                <span className="inline-block bg-amber-400 border border-neutral-800 text-neutral-950 text-[10px] px-2.5 py-0.5 rounded-full font-black">
                  🎖️ 全图鉴达成 🎖️
                </span>
                <h3 className="text-xl font-black text-neutral-900">刘海行为研析大师</h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed font-semibold">
                  恭喜你成功收集并点亮了 6 大当代青年刘海生存面貌！特发此勋章，授予你终极清爽头衔！
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => setShowCelebrate(false)}
                  className="w-full py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 border-2 border-neutral-900 text-neutral-950 font-black text-xs shadow-[3px_3px_0px_#262626] cursor-pointer"
                >
                  收下勋章 🚀
                </button>

                <button 
                  onClick={onResetCollection}
                  className="text-[10px] font-black text-red-500 hover:underline flex items-center gap-1 justify-center mx-auto cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>重置成就，重新打卡 🧹</span>
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: View individual collected barcode item details */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-neutral-950/80 z-50 flex items-center justify-center p-5"
          >
            <motion.div 
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              className="bg-white border-3 border-neutral-900 rounded-[32px] w-full max-w-sm overflow-hidden shadow-[6px_6px_0px_#1a1a1a] relative"
            >
              <button 
                onClick={() => setSelectedCard(null)}
                className="absolute top-4 right-4 p-1.5 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-600 rounded-full z-25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Card visual header */}
              <div className={`h-24 bg-gradient-to-br ${selectedCard.gradient} p-5 flex flex-col justify-end relative overflow-hidden border-b-2 border-neutral-900`}>
                <div className="absolute inset-0 bg-white/10" />
                <div className="relative z-10 flex items-baseline justify-between text-neutral-950 font-black">
                  <h3 className="text-xl font-black">{selectedCard.name}</h3>
                  <span className="text-[9px] font-mono uppercase tracking-wider bg-white/70 px-1.5 py-0.5 rounded-md border border-neutral-900">
                    {selectedCard.emoji} {selectedCard.key}
                  </span>
                </div>
              </div>

              {/* Card content details body */}
              <div className="p-5 space-y-4 text-left">
                <div className="flex gap-2">
                  {selectedCard.badges.map((badge) => (
                    <span key={badge} className="text-[10px] bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-full border border-neutral-200 font-bold">
                      #{badge}
                    </span>
                  ))}
                </div>

                <div className="space-y-2 pb-1 border-t border-neutral-100 pt-3">
                  <p className="text-xs text-neutral-700 leading-relaxed font-bold">
                    📌 评测说明：{selectedCard.description}
                  </p>
                  
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[10px] text-amber-950 font-bold space-y-1">
                    <span className="text-[11px] text-amber-600 font-black">刘海终极现状：</span>
                    <p className="italic leading-relaxed">"{selectedCard.statusText}"</p>
                  </div>
                </div>

                {/* simulated interactive share/trade button */}
                <div className="pt-2 border-t border-neutral-100">
                  <button
                    onClick={() => {
                      onSimulateTrade(selectedCard.key);
                      setSelectedCard(null);
                    }}
                    className="w-full py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 border-2 border-neutral-900 text-neutral-950 font-black text-xs shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4 text-neutral-950 stroke-[2.5]" />
                    <span>赠送/分享刘海码副本 🛫</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button controls bottom bar */}
      <div className="space-y-3 mt-6 pb-2 relative z-20">
        
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={onNavigateToScan}
          className="w-full py-4 rounded-3xl bg-[#FFD54F] hover:bg-[#FBC02D] border-3 border-neutral-900 text-neutral-900 font-black text-sm shadow-[4px_4px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_#1a1a1a] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Award className="w-5 h-5 text-neutral-800 stroke-[2.5]" />
          <span className="tracking-wide">去扫描解锁其它刘海 🔮</span>
        </motion.button>

        <div className="grid grid-cols-2 gap-3.5">
          <button
            onClick={onNavigateHome}
            className="py-3 rounded-2xl bg-white border-2 border-neutral-800 text-xs text-neutral-700 font-black shadow-xs hover:bg-neutral-50 cursor-pointer"
          >
            返回主页
          </button>

          <button
            onClick={onResetCollection}
            className="py-3 rounded-2xl bg-white border-2 border-dashed border-red-300 text-xs text-red-500 font-bold hover:bg-red-50/50 cursor-pointer transition-colors"
          >
            重置集码图库 🧹
          </button>
        </div>
      </div>

    </div>
  );
}
