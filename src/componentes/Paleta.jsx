import Cor from "./Cor";

export default function Paleta({ paleta, aoSelecionar }) {
   return (
      <article
         onClick={() => aoSelecionar(paleta)}
         className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
         <header className="mb-4 flex items-center justify-between">
            <h2 className="font-titulo text-lg font-semibold text-zinc-800">{paleta.nome}</h2>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-500 shadow-sm">
               {paleta.cores.length} cores
            </span>
         </header>

         <div className="mb-4 grid h-16 grid-cols-5 overflow-hidden rounded-xl shadow-inner">
            {paleta.cores.map((cor) => (
               <div key={cor} style={{ backgroundColor: cor }} />
            ))}
         </div>

         <div className="space-y-2">
            {paleta.cores.map((cor) => (
               <Cor key={cor} cor={cor} />
            ))}
         </div>
      </article>
   );
}
