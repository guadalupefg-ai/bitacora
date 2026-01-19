
import React from 'react';
import { ASSETS } from '../../assets';

export const Page1: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <p className="mb-4">
        El presente trabajo documenta una serie de experimentaciones realizadas a lo largo de la cursada de la Diplomatura centradas en la exploración de los contenidos vistos en las clases.
      </p>
      
      <h2 className="font-bold text-[13px] mb-1">Eje conceptual de búsqueda</h2>
      <p className="mb-2">
        El eje que atraviesa las experimentaciones es la analogía entre el rastro físico (huellas, trazos, caminos, mapas) y el rastro digital (latentes, seeds, interpolaciones, modelos, etc).
      </p>
      <p className="mb-6">
        Decido retomar la figura del caracol utilizada en obras anteriores como metáfora central: un organismo que avanza dejando una marca visible, viscosa y temporal, que no es un residuo sino parte constitutiva de su desplazamiento.
      </p>

      <div className="bg-[#4a148c] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Imagen y video - Exploración img2img
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <img src={ASSETS.page1.map1} className="w-full aspect-square object-cover bg-gray-100" />
        <img src={ASSETS.page1.map2} className="w-full aspect-square object-cover bg-gray-100" />
        <img src={ASSETS.page1.map3} className="w-full aspect-square object-cover bg-gray-100" />
      </div>

      <div className="bg-gray-100 p-3 flex text-[10px] gap-4 mb-4">
        <div className="flex-1">
          <span className="font-bold flex items-center gap-1 uppercase"><div className="w-3 h-3 bg-black rounded-full flex items-center justify-center text-white text-[8px]">+</div> Prompt</span>
          <p className="italic mt-1">“A map of a city constructed and drawn by a snail with its slime...”</p>
        </div>
      </div>
    </div>
  );
};
