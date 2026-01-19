
import React from 'react';

export const Page5: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="grid grid-cols-3 gap-2 mb-4">
        <img src="https://picsum.photos/seed/v1/400/300" className="col-span-1 w-full h-40 object-cover" />
        <img src="https://picsum.photos/seed/v2/400/300" className="col-span-1 w-full h-40 object-cover" />
        <img src="https://picsum.photos/seed/v3/400/300" className="col-span-1 w-full h-40 object-cover" />
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <img src="https://picsum.photos/seed/human1/500/500" className="w-full aspect-square object-cover" />
        <img src="https://picsum.photos/seed/human2/500/500" className="w-full aspect-square object-cover" />
      </div>

      <img src="https://picsum.photos/seed/wide/1000/400" className="w-full h-48 object-cover mb-4" />
      
      <p className="text-center italic text-gray-400 mt-4">
        Prototipado de instalaciones lumínicas reactivas basadas en trayectorias orgánicas.
      </p>
    </div>
  );
};
