
import React, { useState } from 'react';
import { Settings } from '../types';

interface Props {
  isMonitoring: boolean;
  currentDb: number;
  settings: Settings;
  onToggleMonitor: () => void;
  onSettingsChange: (s: Settings) => void;
}

const ControlPanel: React.FC<Props> = ({ 
  isMonitoring, 
  currentDb, 
  settings, 
  onToggleMonitor, 
  onSettingsChange 
}) => {
  const [showSettings, setShowSettings] = useState(false);

  // Helper to determine color based on noise
  const getDbColor = () => {
    if (currentDb < settings.growthThreshold) return 'text-green-500';
    if (currentDb < settings.witherThreshold) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleMonitor}
          className={`px-8 py-3 rounded-full font-bold transition-all transform active:scale-95 flex items-center gap-2 ${
            isMonitoring 
            ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-200' 
            : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-200'
          } shadow-lg`}
        >
          <i className={`fas ${isMonitoring ? 'fa-stop' : 'fa-play'}`}></i>
          {isMonitoring ? '停止监测' : '开始监测'}
        </button>

        <div className="flex flex-col">
          <span className="text-xs text-gray-400 font-bold uppercase">当前环境分贝</span>
          <div className={`text-3xl font-black tabular-nums transition-colors duration-200 ${getDbColor()}`}>
            {currentDb} <span className="text-sm font-normal text-gray-400">dB</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <i className="fas fa-cog"></i>
        </button>
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <i className="fas fa-sliders text-emerald-500"></i> 设置参数
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  生长分贝阈值 (低于此值生长): {settings.growthThreshold} dB
                </label>
                <input 
                  type="range" min="10" max="100" 
                  value={settings.growthThreshold}
                  onChange={(e) => onSettingsChange({...settings, growthThreshold: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  枯萎分贝阈值 (超过此值枯萎): {settings.witherThreshold} dB
                </label>
                <input 
                  type="range" min="30" max="120" 
                  value={settings.witherThreshold}
                  onChange={(e) => onSettingsChange({...settings, witherThreshold: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  恢复所需静止时间: {settings.recoveryTime} 秒
                </label>
                <input 
                  type="range" min="5" max="60" 
                  value={settings.recoveryTime}
                  onChange={(e) => onSettingsChange({...settings, recoveryTime: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="mt-8 w-full bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors"
            >
              完成设置
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
