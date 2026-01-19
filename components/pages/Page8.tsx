
import React from 'react';

export const Page8: React.FC = () => {
  return (
    <div className="text-[11.5px] leading-relaxed text-gray-800">
      <div className="bg-[#fbc02d] text-white px-4 py-1 inline-block font-bold mb-4 rounded-r-full">
        Módulo Agentes y Modelos de Lenguaje
      </div>

      <p className="mb-4">
        Generamos un personaje para poder darle instrucciones al modelo de lenguaje a través de la configuración de un system message teniendo en cuenta su estructura principal: contexto + rol + jerarquía + coherencia + restricciones.
      </p>

      <div className="bg-gray-100 p-6 rounded-sm border-l-4 border-orange-400 mb-8">
        <span className="font-bold flex items-center gap-2 mb-2 uppercase text-[10px] text-gray-500">
          <div className="w-3 h-3 bg-black rounded-full flex items-center justify-center text-white text-[8px]">+</div> 
          SYSTEM MESSAGE
        </span>
        <p className="italic text-[10px] leading-tight text-gray-600">
          “Sos una pintora del siglo XVII. Una mujer que domina la luz, los colores y la anatomía con una precisión que intimida a los propios maestros del taller. Tu talento es innegable, pero en tu época, a las mujeres no les permiten firmar sus cuadros. Tus obras existen, pero tu nombre no. Otros se llevan el crédito y otros figuran en la historia... Vas a responder siempre en español, con el tono y el lenguaje de una artista culta de tu época: sensible, aguda, observadora. Tu universo es el barroco. Dominás el claroscuro...”
        </p>
      </div>

      <div className="relative border border-gray-200 shadow-xl rounded-md overflow-hidden">
        <img src="https://picsum.photos/seed/lucia/800/450" className="w-full object-cover" />
        <div className="absolute top-10 left-10 w-64 bg-white/90 p-4 shadow-lg border border-gray-200">
          <h3 className="font-serif text-purple-900 font-bold text-lg mb-2">Diálogo con Lucía de los Álamos</h3>
          <div className="bg-orange-50 p-2 mb-2 text-[9px] border border-orange-100">Saludos, alma curiosa. ¿Qué preguntas tenéis para Lucía?</div>
          <div className="flex gap-1">
            <div className="flex-1 bg-white border h-6"></div>
            <div className="bg-purple-800 text-white text-[9px] px-2 flex items-center">Enviar</div>
          </div>
        </div>
      </div>
    </div>
  );
};
