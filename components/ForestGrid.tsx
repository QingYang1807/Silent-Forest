
import React from 'react';
import { TreeState, Settings } from '../types';
import Tree from './Tree';

interface Props {
  trees: TreeState[];
  onTreeClick: (id: string) => void;
  settings: Settings;
}

const ForestGrid: React.FC<Props> = ({ trees, onTreeClick, settings }) => {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-6 place-items-center">
      {trees.map((tree) => (
        <Tree 
          key={tree.id} 
          tree={tree} 
          onClick={() => onTreeClick(tree.id)}
          settings={settings}
        />
      ))}
    </div>
  );
};

export default ForestGrid;
