
import React from 'react';
import { ASSETS } from '../assets';

export const PageHeader: React.FC = () => {
  return (
    <div className="flex justify-between items-start mb-8">
      <div>
        <h1 className="text-4xl font-light text-[#8e24aa] flex items-center gap-2">
          <span className="w-4 h-8 bg-orange-400 block"></span>
          Bitácora
        </h1>
      </div>
      <div className="text-right text-[10px] text-gray-500 font-medium">
        <p className="tracking-widest">{ASSETS.header.institucion}</p>
        <p className="text-[#c2185b] tracking-wider uppercase">{ASSETS.header.autor}</p>
      </div>
      <div className="ml-4">
        <img src={ASSETS.header.logo} alt="Logo UNA" className="w-10 h-10 object-contain grayscale" />
      </div>
    </div>
  );
};
