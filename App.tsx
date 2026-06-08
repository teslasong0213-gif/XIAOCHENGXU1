/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileFrame } from './components/MobileFrame';
import { HomeView } from './components/HomeView';
import { ScanView } from './components/ScanView';
import { ResultView } from './components/ResultView';
import { AlbumView } from './components/AlbumView';
import { ViewType, BangsCode, UserCollection } from './types';
import { BANGS_CODES } from './data';
import { Sparkles, Info } from 'lucide-react';

const STORAGE_KEY = 'bangs_scanner_user_collection_v2';

export default function App() {
  const [view, setView] = useState<ViewType>('home');
  const [collection, setCollection] = useState<UserCollection>({
    collectedKeys: [],
    totalScanCount: 0,
    lastScanTime: null
  });
  
  const [selectedCode, setSelectedCode] = useState<BangsCode | null>(null);
  const [capturedImg, setCapturedImg] = useState<string | null>(null);

  // Custom visual toast system
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warn' } | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && Array.isArray(parsed.collectedKeys)) {
          setCollection(parsed);
          return;
        }
      }
    } catch (e) {
      console.error('Error loading collections from local storage:', e);
    }
  }, []);

  // Save to local storage whenever collection updates
  const saveCollection = (updated: UserCollection) => {
    setCollection(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Error saving collections to local storage:', e);
    }
  };

  const showToast = (message: string, type: 'success' | 'info' | 'warn' = 'success') => {
    setToast({ message, type });
  };

  // Clear toast after timeout
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Navigate handler
  const handleNavigate = (targetView: ViewType) => {
    setView(targetView);
  };

  // Completed code scanning phase
  const handleScanCompleted = (code: BangsCode, img: string | null) => {
    setSelectedCode(code);
    setCapturedImg(img);
    setView('result');
    showToast(`🔮 获取了专属「${code.name}」进行分析！`, 'info');
  };

  // Collect code action
  const handleCollect = () => {
    if (!selectedCode) return;
    
    const isAlreadyCollected = collection.collectedKeys.includes(selectedCode.key);
    const updatedKeys = isAlreadyCollected 
      ? collection.collectedKeys 
      : [...collection.collectedKeys, selectedCode.key];

    const updatedCollection: UserCollection = {
      collectedKeys: updatedKeys,
      totalScanCount: collection.totalScanCount + 1,
      lastScanTime: new Date().toISOString()
    };

    saveCollection(updatedCollection);
    setView('album');
    
    if (isAlreadyCollected) {
      showToast(`✨ 该卡片「${selectedCode.name}」在你的册中已拥有，数量+1并入档！`, 'info');
    } else {
      if (updatedKeys.length === BANGS_CODES.length) {
        showToast(`👑 恭喜达成满绩！集齐六大刘海码称号！`, 'success');
      } else {
        showToast(`🎉 成功收下「${selectedCode.name}」，已点亮集卡册！`, 'success');
      }
    }
  };

  const handleResetCollection = () => {
    // Elegant, clean cartoon state verification
    const cleared: UserCollection = {
      collectedKeys: [],
      totalScanCount: 0,
      lastScanTime: null
    };
    saveCollection(cleared);
    showToast('🧹 已成功清空卡册！快去扫描刘海重新收集吧！', 'warn');
    setView('home');
  };

  const handleSimulateTrade = (key: string) => {
    const matched = BANGS_CODES.find(c => c.key === key);
    if (matched) {
      showToast(`🛫 「${matched.name}」分享链接已复制！发送好友即可一键赠送！`, 'success');
    }
  };

  // Render view router based on current state
  const renderCurrentView = () => {
    switch (view) {
      case 'home':
        return (
          <HomeView 
            collection={collection} 
            onNavigate={(tgt) => handleNavigate(tgt)} 
          />
        );
      case 'scan':
        return (
          <ScanView 
            onScanCompleted={handleScanCompleted} 
            onNavigateBack={() => handleNavigate('home')} 
          />
        );
      case 'result':
        if (!selectedCode) {
          setView('home');
          return null;
        }
        return (
          <ResultView 
            code={selectedCode}
            capturedImg={capturedImg}
            onCollect={handleCollect}
            onScanAgain={() => setView('scan')}
            onGoToAlbum={() => setView('album')}
          />
        );
      case 'album':
        return (
          <AlbumView 
            collection={collection}
            onNavigateHome={() => handleNavigate('home')}
            onNavigateToScan={() => handleNavigate('scan')}
            onResetCollection={handleResetCollection}
            onSimulateTrade={handleSimulateTrade}
          />
        );
      default:
        return (
          <HomeView 
            collection={collection} 
            onNavigate={(tgt) => handleNavigate(tgt)} 
          />
        );
    }
  };

  return (
    <MobileFrame>
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -40, x: '-50%' }}
            className={`absolute top-4 left-1/2 z-50 w-[90%] max-w-[340px] px-4 py-2.5 rounded-2xl text-xs font-black shadow-[4px_4px_0px_#1a1a1a] flex items-center gap-2 border-2 pointer-events-none ${
              toast.type === 'success' 
                ? 'bg-emerald-50 border-neutral-900 text-emerald-950' 
                : toast.type === 'warn' 
                ? 'bg-rose-50 border-neutral-900 text-rose-950' 
                : 'bg-amber-50 border-neutral-900 text-amber-950'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
            <div className="flex-1 leading-normal">{toast.message}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main viewport transition wrapper */}
      <div className="flex-1 flex flex-col relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex-1 flex flex-col"
          >
            {renderCurrentView()}
          </motion.div>
        </AnimatePresence>
      </div>
    </MobileFrame>
  );
}

