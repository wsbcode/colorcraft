import { useState } from "react";
import BotaoCopiar from "./BotaoCopiar";

export default function Cor({ cor, vertical = false }) {
   const [copiado, setCopiado] = useState(false);

   const copiarHex = async (evento) => {
      evento.stopPropagation();
      await navigator.clipboard.writeText(cor);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1200);
   };

   return (
      <div
         className={`flex ${vertical ? "flex-col gap-3" : "items-center gap-3"} rounded-2xl bg-white p-3 shadow-md`}
      >
         <div
            className="h-12 w-12 shrink-0 rounded-xl shadow-inner ring-1 ring-black/5"
            style={{ backgroundColor: cor }}
         />
         <div className="flex flex-1 items-center justify-between gap-2">
            <span className="font-mono text-sm font-semibold tracking-wide text-zinc-700">
               {cor}
            </span>
            <BotaoCopiar
               texto="Copiar"
               aoClicar={copiarHex}
               copiado={copiado}
               classe="px-2 py-1 text-xs"
            />
         </div>
      </div>
   );
}
