
import React from 'react';

export const Page7: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="bg-[#e65100] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Código
      </div>

      <p className="mb-4">
        En esta clase logré crear un repositorio en Github <a href="https://github.com/guadalupefg-ai/" className="text-orange-700 font-bold underline">https://github.com/guadalupefg-ai/</a>
      </p>

      <img src="https://picsum.photos/seed/github/800/400" className="w-full border border-gray-200 mb-6" />

      <p className="mb-4">
        También exploramos el Vibe Coding en el que armé un mapa interactivo y un juego con pelotas:
      </p>
      
      <div className="space-y-1 mb-6 text-[10px]">
        <a href="https://guadalupefg-ai.github.io/mapas1/" className="block text-pink-600 underline">https://guadalupefg-ai.github.io/mapas1/</a>
        <a href="https://guadalupefg-ai.github.io/mapas2/" className="block text-pink-600 underline">https://guadalupefg-ai.github.io/mapas2/</a>
        <a href="https://guadalupefg-ai.github.io/santi-pelotas-voladoras/" className="block text-pink-600 underline">https://guadalupefg-ai.github.io/santi-pelotas-voladoras/</a>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <img src="https://picsum.photos/seed/game1/400/300" className="w-full object-cover border" />
        <img src="https://picsum.photos/seed/game2/400/300" className="w-full object-cover border" />
      </div>
      <img src="https://picsum.photos/seed/game3/800/300" className="w-full h-32 object-cover border" />
    </div>
  );
};
