
import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-emerald-800 tracking-tight flex items-center justify-center gap-3">
        嘘! 让小树安静生长! 🤫🌱
      </h1>
      <p className="mt-2 text-emerald-600 font-medium opacity-80">保持教室安静，一起守护这一片森林</p>
    </div>
  );
};

export default Header;
