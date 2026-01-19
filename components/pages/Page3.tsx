
import React from 'react';
import { ASSETS } from '../../assets';

export const Page3: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="bg-[#4a148c] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Imagen y video - Exploración img2vid
      </div>
      
      <p className="mb-6">
        Tomé una de estas últimas imágenes generadas para probar con la generación de imagen a video. 
      </p>

      <div className="relative group cursor-pointer aspect-video bg-gray-200 flex items-center justify-center rounded-lg overflow-hidden border-4 border-white shadow-xl">
        <img src={ASSETS.page3.videoThumbnail} className="w-full h-full object-cover grayscale-[0.2]" />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition-all group-hover:bg-black/40">
           <svg className="w-20 h-20 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
             <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
           </svg>
        </div>
      </div>
    </div>
  );
};
