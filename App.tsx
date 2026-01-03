
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TreeState, Settings } from './types';
import ForestGrid from './components/ForestGrid';
import ControlPanel from './components/ControlPanel';
import Header from './components/Header';

const INITIAL_TREES = Array.from({ length: 61 }, (_, i) => ({
  id: `tree-${3101 + i}`,
  name: (3101 + i).toString(),
  growth: 10,
  isWithered: false,
  witheredAt: null,
}));

const App: React.FC = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [currentDb, setCurrentDb] = useState(0);
  const [trees, setTrees] = useState<TreeState[]>(INITIAL_TREES);
  const [settings, setSettings] = useState<Settings>({
    growthThreshold: 45,
    witherThreshold: 75,
    recoveryTime: 20,
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const requestRef = useRef<number>();

  // Audio Logic
  const startMonitoring = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      setIsMonitoring(true);
    } catch (err) {
      alert('无法访问麦克风，请检查权限。');
      console.error(err);
    }
  };

  const stopMonitoring = () => {
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
    setIsMonitoring(false);
    setCurrentDb(0);
  };

  // Main growth logic loop
  useEffect(() => {
    if (!isMonitoring) return;

    const update = () => {
      if (!analyserRef.current) return;
      
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      
      // Simple RMS-like decibel calculation
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      const db = Math.round(average);
      setCurrentDb(db);

      setTrees(prevTrees => prevTrees.map(tree => {
        const now = Date.now();
        let { growth, isWithered, witheredAt } = tree;

        // Recovery logic: if withered and it's been quiet for long enough
        if (isWithered && witheredAt) {
          const secondsSinceWithered = (now - witheredAt) / 1000;
          if (secondsSinceWithered >= settings.recoveryTime && db < settings.growthThreshold) {
            isWithered = false;
            witheredAt = null;
            growth = 5; // Start fresh
          }
        }

        if (!isWithered) {
          if (db >= settings.witherThreshold) {
            // Withered due to noise
            isWithered = true;
            witheredAt = now;
            growth = 0;
          } else if (db < settings.growthThreshold) {
            // Grow slowly
            growth = Math.min(100, growth + 0.15);
          } else {
            // Shrink slowly (reverse growth)
            growth = Math.max(0, growth - 0.1);
          }
        }

        return { ...tree, growth, isWithered, witheredAt };
      }));

      requestRef.current = requestAnimationFrame(update);
    };

    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isMonitoring, settings]);

  const handleTreeClick = useCallback((id: string) => {
    setTrees(prev => prev.map(t => 
      t.id === id ? { ...t, isWithered: true, witheredAt: Date.now(), growth: 0 } : t
    ));
  }, []);

  return (
    <div className="flex flex-col h-screen p-4 md:p-8 space-y-6">
      <Header />
      
      <ControlPanel 
        isMonitoring={isMonitoring}
        currentDb={currentDb}
        settings={settings}
        onToggleMonitor={() => isMonitoring ? stopMonitoring() : startMonitoring()}
        onSettingsChange={setSettings}
      />

      <div className="flex-1 bg-white/40 rounded-3xl p-6 shadow-inner overflow-y-auto">
        <ForestGrid 
          trees={trees} 
          onTreeClick={handleTreeClick} 
          settings={settings}
        />
      </div>

      <footer className="text-center text-gray-500 text-sm py-2">
        <p>让安静成为力量，让小树见证成长 🌱</p>
      </footer>
    </div>
  );
};

export default App;
