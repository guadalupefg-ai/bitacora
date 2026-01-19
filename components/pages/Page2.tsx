
import React from 'react';
import { ASSETS } from '../../assets';

export const Page2: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <p className="mb-4">En la siguiente clase, seguí probando diferentes configuraciones y fui generando diferentes imágenes de ciudad.</p>
      
      <div className="grid grid-cols-3 grid-rows-2 gap-2 mb-6">
        {ASSETS.page2.cities.map((url, i) => (
          <img key={i} src={url} className="w-full aspect-square object-cover" />
        ))}
      </div>

      <p className="mb-4 font-bold">Estas imágenes incorporan al caracol:</p>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {ASSETS.page2.snails.map((url, i) => (
          <img key={i} src={url} className="w-full aspect-square object-cover" />
        ))}
      </div>
    </div>
  );
};
