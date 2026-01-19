
import React from 'react';
import { ASSETS } from '../../assets';

export const Page6: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="bg-[#8e24aa] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Sonido
      </div>

      <div className="space-y-4 mb-8">
        <p>
          Finalmente terminamos generando sonido desde un video, para lo que utilicé una animación en base a un cuadro mio que representa los lagos del sur.
        </p>
      </div>

      <div className="relative group cursor-pointer aspect-[3/4] max-w-sm mx-auto bg-gray-200 flex items-center justify-center rounded-sm overflow-hidden border-white border-[10px] shadow-lg">
        <img src={ASSETS.page6.painting} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center transition-all group-hover:bg-black/30">
           <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
             <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
           </svg>
        </div>
      </div>
    </div>
  );
};
