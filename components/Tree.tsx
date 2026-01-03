
import React from 'react';
import { TreeState, Settings } from '../types';

interface Props {
  tree: TreeState;
  onClick: () => void;
  settings: Settings;
}

const Tree: React.FC<Props> = ({ tree, onClick }) => {
  // Calculate scale based on growth
  // 10% base scale, max 100%
  const scale = tree.isWithered ? 0.3 : (0.2 + (tree.growth / 100) * 0.8);
  
  return (
    <div 
      className="group relative flex flex-col items-center cursor-pointer select-none"
      onClick={onClick}
    >
      {/* Grass Patch */}
      <div className="w-16 h-8 bg-emerald-200 rounded-[100%] absolute -bottom-1 shadow-inner group-hover:bg-emerald-300 transition-colors"></div>
      
      {/* Tree Visualization */}
      <div 
        className="relative z-10 transition-all duration-700 ease-out flex items-center justify-center h-20 w-20"
        style={{ transform: `scale(${scale})` }}
      >
        {tree.isWithered ? (
          <div className="text-4xl filter grayscale contrast-50 opacity-60">
            🍂
          </div>
        ) : (
          <div className="flex flex-col items-center">
            {/* SVG Tree for smoother scaling than emojis if desired, but emojis are simple and clear */}
            {tree.growth < 30 ? (
               <span className="text-2xl animate-bounce">🌱</span>
            ) : tree.growth < 70 ? (
               <span className="text-4xl">🪴</span>
            ) : (
               <span className="text-6xl">🌳</span>
            )}
          </div>
        )}
      </div>

      {/* Student Name */}
      <div className="mt-1 px-2 py-0.5 bg-white/80 backdrop-blur-sm rounded-md shadow-sm z-20">
        <span className={`text-[10px] font-bold ${tree.isWithered ? 'text-red-400' : 'text-emerald-700'}`}>
          {tree.name}
        </span>
      </div>

      {/* Hover Info */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
        成长值: {Math.round(tree.growth)}% {tree.isWithered ? '(枯萎中)' : ''}
      </div>
    </div>
  );
};

export default Tree;
