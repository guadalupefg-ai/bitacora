
import React from 'react';

export const Page4: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="bg-[#4a148c] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Imagen y video - Exploración Concepto
      </div>
      
      <p className="mb-6">
        Paralelamente a los conceptos que fui desarrollando fui generando diferentes tipos de imágenes relacionadas que van desde la exploración morfologica del caracol y su baba, diferentes texturas y contextos, un posible escenario de instalación interactiva, etc.
      </p>

      <div className="grid grid-cols-3 gap-2 mb-8">
        <img src="https://picsum.photos/seed/concept1/300/300" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/concept2/300/300" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/concept3/300/300" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/concept4/300/300" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/concept5/300/300" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/concept6/300/300" className="w-full aspect-square object-cover" />
      </div>

      <div className="grid grid-cols-10 gap-1 opacity-80">
        {[...Array(20)].map((_, i) => (
          <img key={i} src={`https://picsum.photos/seed/thumb${i}/50/50`} className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all cursor-pointer" />
        ))}
      </div>
    </div>
  );
};
