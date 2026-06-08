import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Camera, Upload, ArrowLeft, Sliders, RefreshCw, Sparkles, Check, Info, Flame, ChevronRight, Share2, Award, Users, CornerDownRight } from 'lucide-react';
import { BangsCode } from '../types';
import { BANGS_CODES, MOCK_AVATARS, getMatchingCodeByCharacteristics } from '../data';

interface ScanViewProps {
  onScanCompleted: (code: BangsCode, capturedImg: string | null) => void;
  onNavigateBack: () => void;
}

export function ScanView({ onScanCompleted, onNavigateBack }: ScanViewProps) {
  // Mode selection: 'camera' vs 'emulator'
  const [mode, setMode] = useState<'camera' | 'emulator'>('emulator');
  
  // Camera streams
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Parameters
  const [neatness, setNeatness] = useState(65);
  const [density, setDensity] = useState(55);
  const [grease, setGrease] = useState(78); // set default grease to 78% as in screenshot!
  const [bounce, setBounce] = useState(40);

  const [selectedAvatar, setSelectedAvatar] = useState(MOCK_AVATARS[3]); // Default to commute/overtime characteristics
  const [uploadedImgUrl, setUploadedImgUrl] = useState<string | null>(null);

  // Scan phase: 'ready' -> 'scanning'
  const [scanPhase, setScanPhase] = useState<'ready' | 'scanning'>('ready');
  const [logIndex, setLogIndex] = useState(0);
  const [logMessages, setLogMessages] = useState<string[]>([]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const handleSelectAvatar = (avatar: typeof MOCK_AVATARS[0]) => {
    setSelectedAvatar(avatar);
    setNeatness(avatar.characteristics.neatness);
    setDensity(avatar.characteristics.density);
    setGrease(avatar.characteristics.grease);
    setBounce(avatar.characteristics.bounce);
    setUploadedImgUrl(null);
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 400 }, height: { ideal: 400 } }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.warn('Camera failed to start:', err);
      setCameraError('由于浏览器限制，已启用趣味预览/属性调节测试玩法！');
      setMode('emulator');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleModeChange = (targetMode: 'camera' | 'emulator') => {
    if (targetMode === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    setMode(targetMode);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImgUrl(url);
    }
  };

  const triggerScan = () => {
    setScanPhase('scanning');
    setLogIndex(0);

    const matchChar = { neatness, density, grease, bounce };
    const matchedCode = getMatchingCodeByCharacteristics(matchChar);

    const logs = [
      `🔍 正在初始化额头油脂分析仪...`,
      `🧬 检测发丝直径与排列整齐度: ${neatness}%`,
      `📊 正在评估重力抗性 & 空气回弹值: ${bounce}%`,
      `🏷️ 提取当前的实时头皮出油程度: ${grease}%`,
      `🤖 对比云端六大常态刘海条码基因...`,
      `🎉 匹配成功！生成专属「${matchedCode.name}»中...`
    ];
    setLogMessages(logs);
  };

  // Run through scanning log animations
  useEffect(() => {
    if (scanPhase !== 'scanning') return;

    if (logIndex < logMessages.length) {
      const timer = setTimeout(() => {
        setLogIndex(prev => prev + 1);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        const matchChar = { neatness, density, grease, bounce };
        const matchedCode = getMatchingCodeByCharacteristics(matchChar);

        let capturedImg: string | null = null;
        if (mode === 'camera' && videoRef.current) {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = 300;
            canvas.height = 300;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(videoRef.current, 50, 50, 300, 300, 0, 0, 300, 300);
              capturedImg = canvas.toDataURL('image/jpeg');
            }
          } catch (e) {
            console.error(e);
          }
        } else if (uploadedImgUrl) {
          capturedImg = uploadedImgUrl;
        } else {
          capturedImg = selectedAvatar.url;
        }

        stopCamera();
        onScanCompleted(matchedCode, capturedImg);
        setScanPhase('ready');
      }, 600);
      return () => clearTimeout(finishTimer);
    }
  }, [scanPhase, logIndex, logMessages]);

  // Social rankings mock data matching image
  const leaderboards = [
    { rank: 1, name: '阿宁', level: 'Lv.6 油王', score: '64%', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80', active: true },
    { rank: 2, name: '小周', level: 'Lv.8 守护者', score: '12天连续守护', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80', active: true },
    { rank: 3, name: '可乐不加冰', level: 'Lv.5 清爽达人', score: '52%', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80', active: false }
  ];

  return (
    <div className="flex-1 flex flex-col justify-start bg-[#F6F6F6] text-neutral-900 overflow-y-auto overflow-x-hidden relative scrollbar-none pb-8 select-none">
      
      {/* Top Navigation Custom Header matching Screenshot 1 */}
      <div className="px-5 py-3.5 bg-white border-b border-neutral-100 flex items-center justify-between z-30 shrink-0 sticky top-0 shadow-sm">
        <button 
          onClick={() => {
            stopCamera();
            onNavigateBack();
          }}
          className="p-1.5 hover:bg-neutral-100 rounded-full text-neutral-600 hover:text-black cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
        </button>
        <div className="text-center">
          <h2 className="text-base font-black tracking-tight text-neutral-900">刘海条码打卡</h2>
          <p className="text-[10px] text-neutral-400 font-bold tracking-wider">今天扫了吗？</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Mock mini WeChat buttons */}
          <div className="flex gap-1.5 bg-neutral-100 px-2.5 py-1.5 rounded-full border border-neutral-200 text-neutral-700 font-bold text-xs scale-90">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 self-center"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 self-center"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 self-center"></span>
          </div>
        </div>
      </div>

      {/* Main body wrapper */}
      <div className="p-4 space-y-4 flex-1">
        
        {/* Toggle camera vs simulator sliders */}
        {scanPhase === 'ready' && (
          <div className="grid grid-cols-2 p-1 bg-white border border-neutral-200 rounded-2xl shadow-sm">
            <button
              onClick={() => handleModeChange('emulator')}
              className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mode === 'emulator' 
                  ? 'bg-amber-400 text-neutral-950 border border-amber-500 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-850'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 stroke-[2.5]" />
              参数微调模式
            </button>
            <button
              onClick={() => handleModeChange('camera')}
              className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mode === 'camera' 
                  ? 'bg-amber-400 text-neutral-950 border border-amber-500 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-850'
              }`}
            >
              <Camera className="w-3.5 h-3.5 stroke-[2.5]" />
              实况相机扫码
            </button>
          </div>
        )}

        {/* Cam box / Viewport matching yellow-framed layout with barcode stickers */}
        <div className="relative aspect-[4/3] w-full rounded-[28px] bg-neutral-900 border-4 border-white shadow-md overflow-hidden shrink-0 flex items-center justify-center">
          
          {scanPhase === 'scanning' ? (
            // Scanning Cyber Overlay matching screenshot
            <div className="absolute inset-0 flex flex-col justify-between p-4 z-20 bg-slate-950/85">
              <div className="absolute inset-0 opacity-45">
                <img 
                  src={uploadedImgUrl || selectedAvatar.url} 
                  alt="Analyzing Hair" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Scanning yellow line */}
              <motion.div 
                animate={{ 
                  y: ['0px', '220px', '0px'] 
                }}
                transition={{ 
                  duration: 2.2, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
                className="absolute top-0 left-0 right-0 h-1 bg-yellow-400 shadow-[0_0_15px_#f59e0b] z-10 pointer-events-none"
              />

              {/* Status Sticker */}
              <div className="absolute top-3 right-3 bg-red-500 text-white font-black text-[9px] px-2 py-1 rounded-md animate-bounce flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                DANGER: OILY STATUS
              </div>

              {/* Logs terminal */}
              <div className="mt-auto space-y-1 font-mono text-[10px] text-yellow-400 bg-black/90 p-3 rounded-2xl border border-yellow-500/20 backdrop-blur z-20 shadow-lg">
                <div className="text-yellow-400 font-extrabold flex items-center gap-1.5 mb-1 text-[11px]">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  ANALYZING HAIR METRICS...
                </div>
                {logMessages.slice(0, logIndex + 1).map((log, index) => (
                  <motion.p 
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={index}
                    className="truncate text-white"
                  >
                    {log}
                  </motion.p>
                ))}
              </div>
            </div>
          ) : (
            // Normal Cambox Viewport with yellow corners
            <div className="w-full h-full relative">
              {mode === 'camera' ? (
                <video 
                  ref={videoRef}
                  autoPlay 
                  playsInline 
                  muted 
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <img 
                  src={uploadedImgUrl || selectedAvatar.url} 
                  alt="Bangs Snapshot" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Yellow target borders */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-4 border-l-4 border-amber-400 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-4 border-r-4 border-amber-400 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-4 border-l-4 border-amber-400 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-4 border-r-4 border-amber-400 rounded-br-lg" />

              {/* Barcode top-left capsule sticker */}
              <div className="absolute top-4 left-6 inline-flex items-center gap-1.5 bg-neutral-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-bold border border-white/10">
                <span className="font-mono">|||||| 扫描中...</span>
              </div>

              {/* Right cute Speech bubble widget like screenshot */}
              <div className="absolute -top-1 -right-1 scale-90 bg-white border-2 border-neutral-800 px-3 py-1 rounded-2xl shadow-md rotate-6 text-[10px] font-bold">
                油也要有仪式感！👅
              </div>
            </div>
          )}
        </div>

        {/* Diagnostic info block matching Screenshot: "今日油度" & "社交值" */}
        <div className="bg-white border-2 border-neutral-200/80 rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-neutral-100">
            <span className="text-xs font-black text-neutral-800 flex items-center gap-1">
              <Check className="w-4 h-4 text-emerald-500 stroke-[3]" />
              发丝扫描属性状态
            </span>
            <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              实时估算
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            
            {/* Today's grease score panel */}
            <div className="bg-yellow-50/40 p-2.5 rounded-2xl border border-amber-200/60 relative flex flex-col justify-between">
              <span className="text-[10px] font-bold text-neutral-400">今日油度：</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black text-neutral-800">{grease}%</span>
                <span className="text-[10px] text-amber-500 font-extrabold">
                  {grease >= 70 ? '⚠️ 重度出油' : grease >= 40 ? '👔 正常代谢' : '✨ 干爽空气感'}
                </span>
              </div>
              {/* Cute little teardrop droplet symbol like screenshot */}
              <div className="absolute right-2.5 bottom-2.5 w-7 h-7 bg-amber-400 rounded-full border border-neutral-800 flex items-center justify-center text-xs shadow-sm shadow-amber-500/20">
                💧
              </div>
            </div>

            {/* Simulated social value (+10) panel */}
            <div className="bg-emerald-50/40 p-2.5 rounded-2xl border border-emerald-200/60 relative flex flex-col justify-between">
              <span className="text-[10px] font-bold text-neutral-400">社交活力值：</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black text-emerald-500">+{neatness - Math.floor(grease / 2)}</span>
                <span className="text-[10px] text-emerald-600 font-bold">活力高昂</span>
              </div>
              <div className="absolute right-2.5 bottom-2.5 w-7 h-7 bg-emerald-400 rounded-full border border-neutral-800 flex items-center justify-center text-xs shadow-sm">
                🔋
              </div>
            </div>

          </div>

          {/* Interactive slider option for parameters */}
          {mode === 'emulator' && (
            <div className="bg-neutral-50/80 p-3 rounded-2xl border border-neutral-200 space-y-2.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500">
                <span>🧬 调节下方参数即时刷新右上角预估数据:</span>
                <span className="text-indigo-600 font-mono">微调属性测试不同码</span>
              </div>

              {/* Simple grid range adjuster */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <div className="space-y-0.5">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-600">
                    <span>梳整度</span>
                    <span className="text-amber-500">{neatness}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={neatness} 
                    onChange={e => {setNeatness(Number(e.target.value)); setUploadedImgUrl(null);}}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-0.5">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-600">
                    <span>发量厚度</span>
                    <span className="text-amber-500">{density}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={density} 
                    onChange={e => {setDensity(Number(e.target.value)); setUploadedImgUrl(null);}}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-0.5">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-600">
                    <span>出油率</span>
                    <span className="text-amber-500">{grease}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={grease} 
                    onChange={e => {setGrease(Number(e.target.value)); setUploadedImgUrl(null);}}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-0.5">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-600">
                    <span>蓬松弹性</span>
                    <span className="text-amber-500">{bounce}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={bounce} 
                    onChange={e => {setBounce(Number(e.target.value)); setUploadedImgUrl(null);}}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Preset hair templates */}
              <div className="pt-2 border-t border-neutral-200/50">
                <div className="flex items-center justify-between text-[9px] text-neutral-400 font-bold mb-1.5">
                  <span>快速代入发丝现状模板：</span>
                  <label className="text-indigo-600 hover:underline cursor-pointer flex items-center gap-0.5 font-bold">
                    <Upload className="w-2.5 h-2.5" /> 上传自拍自画像
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {MOCK_AVATARS.map((avatar) => {
                    const isSel = selectedAvatar.id === avatar.id && !uploadedImgUrl;
                    return (
                      <button
                        key={avatar.id}
                        onClick={() => handleSelectAvatar(avatar)}
                        className={`flex-shrink-0 flex items-center gap-1.5 p-1 rounded-xl border text-[9px] font-bold transition-all ${
                          isSel ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-white border-neutral-200 text-neutral-600'
                        }`}
                      >
                        <img src={avatar.url} alt={avatar.name} className="w-5 h-5 rounded-md object-cover" referrerPolicy="no-referrer" />
                        <span>{avatar.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Big Yellow CTA Button to Trigger Sweep with dynamic hand-drawn styling */}
        {scanPhase === 'ready' && (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={triggerScan}
            className="w-full py-4 rounded-3xl bg-[#FFD54F] hover:bg-[#FBC02D] border-3 border-neutral-900 text-neutral-900 font-black text-sm shadow-[4px_4px_0px_#262626] hover:shadow-[2px_2px_0px_#262626] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer text-center relative"
          >
            <div className="w-5 h-5 bg-neutral-900 text-white rounded flex items-center justify-center text-xs font-black">
              🔲
            </div>
            <span className="tracking-widest text-base">立即开始扫描刘海</span>
          </motion.button>
        )}

        {/* Continuous Punch-in Streak Card matching Screenshot */}
        <div className="bg-amber-100/50 border border-amber-200 rounded-3xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-amber-400/10 blur-xl pointer-events-none rounded-full" />
          <div className="flex items-start justify-between">
            <div className="flex gap-2 items-center">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-orange-400 to-amber-400 border border-neutral-800 flex items-center justify-center text-lg animate-pulse shadow-sm">
                🔥
              </div>
              <div>
                <h4 className="text-xs font-black text-neutral-900 flex items-baseline gap-1">
                  已连续打卡 <span className="text-orange-500 font-black text-base">6</span> 天
                </h4>
                <p className="text-[10px] text-neutral-500 font-medium">再坚持 1 天即可解锁金牌新勋章！</p>
              </div>
            </div>
            
            {/* Days list with checkmark icons */}
            <div className="flex gap-1.5 self-center">
              {[1, 2, 3, 4, 5, 6].map((day) => (
                <div key={day} className="flex flex-col items-center gap-0.5">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    day === 6 
                      ? 'bg-amber-400 border-neutral-800 text-neutral-950 font-black scale-110 shadow-sm' 
                      : 'bg-emerald-500 border-emerald-600 text-white'
                  }`}>
                    {day === 6 ? '🔥' : <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-[8px] text-neutral-400 font-bold scale-90">{day}天</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Mission item capsule matching image */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-lg">
              📅
            </div>
            <div>
              <h5 className="text-[11px] font-black text-neutral-800">今日打卡任务：</h5>
              <p className="text-[10px] text-neutral-500 font-medium">扫描你的刘海条码并分享到集卡册</p>
            </div>
          </div>
          <button 
            onClick={triggerScan}
            className="px-3.5 py-1.5 rounded-full bg-amber-400 border border-neutral-800 text-[10px] font-black text-neutral-950 shadow-sm hover:scale-102 flex items-center gap-1 cursor-pointer"
          >
            <span>去扫描</span>
            <ChevronRight className="w-3 h-3 stroke-[2.5]" />
          </button>
        </div>

        {/* Share card widget matching Screenshot */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-neutral-800 flex items-center justify-center text-base">
              📊
            </div>
            <div>
              <h5 className="text-[11px] font-black text-neutral-800">分享今天的条码战绩：</h5>
              <p className="text-[10px] text-neutral-500 font-medium font-mono">晒出实时油度，收获大家的点赞与赞叹！</p>
            </div>
          </div>
          <button 
            onClick={() => onScanCompleted(BANGS_CODES[1], null)}
            className="px-4 py-1.5 rounded-full bg-emerald-400 border border-neutral-800 text-[10px] font-black hover:scale-102 cursor-pointer flex items-center gap-0.5"
          >
            <span>生成海报</span>
            <ChevronRight className="w-3 h-3 stroke-[3]" />
          </button>
        </div>

        {/* Leaderboards listing matching image */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-neutral-100">
            <span className="text-xs font-black text-neutral-800 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-orange-400" />
              好友动态榜
            </span>
            <span className="text-[10px] text-neutral-400 hover:text-neutral-600 font-semibold cursor-pointer">
              查看更多 &gt;
            </span>
          </div>

          <div className="space-y-2.5">
            {leaderboards.map((user) => (
              <div key={user.rank} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                    user.rank === 1 ? 'bg-amber-400 border border-neutral-800 text-neutral-900' :
                    user.rank === 2 ? 'bg-neutral-200 border border-neutral-400 text-neutral-600' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {user.rank}
                  </span>
                  
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-neutral-300 object-cover" referrerPolicy="no-referrer" />
                  
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-neutral-800">{user.name}</span>
                      <span className="text-[8px] bg-amber-400/25 border border-amber-300 text-amber-800 px-1.5 py-0.2 rounded-md font-bold scale-90">
                        {user.level}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-mono text-neutral-500 font-bold">
                    {user.rank === 2 ? user.score : `今日油度 ${user.score}`}
                  </span>
                  <span className="text-xs text-orange-500">🔥</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
