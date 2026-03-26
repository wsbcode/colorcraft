import { useMemo, useState } from "react";
import { Code2, Copy, X } from "lucide-react";
import Cor from "./Cor";
import BotaoCopiar from "./BotaoCopiar";
import { gerarCodigoCss, gerarCodigoTailwind } from "../utilidades/paletas";

export default function DetalhesPaleta({ paleta, aoFechar }) {
   const [mostrarCodigo, setMostrarCodigo] = useState(false);
   const [copiouTudo, setCopiouTudo] = useState(false);
   const [copiouCss, setCopiouCss] = useState(false);
   const [copiouTailwind, setCopiouTailwind] = useState(false);

   const codigoCss = useMemo(() => gerarCodigoCss(paleta.cores), [paleta.cores]);
   const codigoTailwind = useMemo(() => gerarCodigoTailwind(paleta.cores), [paleta.cores]);

   const copiarTudo = async () => {
      await navigator.clipboard.writeText(paleta.cores.join(", "));
      setCopiouTudo(true);
      setTimeout(() => setCopiouTudo(false), 1200);
   };

   const copiarCss = async () => {
      await navigator.clipboard.writeText(codigoCss);
      setCopiouCss(true);
      setTimeout(() => setCopiouCss(false), 1200);
   };

   const copiarTailwind = async () => {
      await navigator.clipboard.writeText(codigoTailwind);
      setCopiouTailwind(true);
      setTimeout(() => setCopiouTailwind(false), 1200);
   };

   return (
      <div
         className="fixed inset-0 z-40 grid place-items-center bg-zinc-900/25 p-4 backdrop-blur-sm"
         onClick={aoFechar}
      >
         <section
            className="w-full max-w-3xl rounded-2xl bg-white p-5 shadow-2xl [animation:entrada_0.25s_ease-out] sm:p-7"
            onClick={(evento) => evento.stopPropagation()}
         >
            <header className="mb-5 flex items-center justify-between">
               <div>
                  <h3 className="font-titulo text-2xl text-zinc-900">{paleta.nome}</h3>
                  <p className="text-sm text-zinc-500">Visualização detalhada da paleta</p>
               </div>
               <button
                  type="button"
                  onClick={aoFechar}
                  className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 shadow-sm transition hover:text-zinc-800"
                  aria-label="Fechar visualização"
               >
                  <X size={18} />
               </button>
            </header>

            <div className="mb-6 grid gap-3 sm:grid-cols-2">
               {paleta.cores.map((cor) => (
                  <Cor key={cor} cor={cor} vertical />
               ))}
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
               <BotaoCopiar
                  texto="Copiar todas as cores"
                  aoClicar={copiarTudo}
                  copiado={copiouTudo}
                  classe="inline-flex items-center gap-2"
               />
               <button
                  type="button"
                  onClick={() => setMostrarCodigo((valorAnterior) => !valorAnterior)}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition hover:bg-white hover:shadow-md"
               >
                  <Code2 size={16} />
                  {mostrarCodigo ? "Ocultar código" : "Gerar código automaticamente"}
               </button>
            </div>

            {mostrarCodigo && (
               <div className="grid gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2">
                  <article>
                     <div className="mb-2 flex items-center justify-between">
                        <h4 className="font-semibold text-zinc-700">CSS padrão</h4>
                        <button
                           type="button"
                           onClick={copiarCss}
                           className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-xs font-semibold text-zinc-700 shadow-sm"
                        >
                           <Copy size={14} />
                           {copiouCss ? "Copiado!" : "Copiar"}
                        </button>
                     </div>
                     <pre className="overflow-auto rounded-xl bg-white p-3 text-xs text-zinc-700 shadow-inner">
                        <code>{codigoCss}</code>
                     </pre>
                  </article>

                  <article>
                     <div className="mb-2 flex items-center justify-between">
                        <h4 className="font-semibold text-zinc-700">Tailwind personalizado</h4>
                        <button
                           type="button"
                           onClick={copiarTailwind}
                           className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-xs font-semibold text-zinc-700 shadow-sm"
                        >
                           <Copy size={14} />
                           {copiouTailwind ? "Copiado!" : "Copiar"}
                        </button>
                     </div>
                     <pre className="overflow-auto rounded-xl bg-white p-3 text-xs text-zinc-700 shadow-inner">
                        <code>{codigoTailwind}</code>
                     </pre>
                  </article>
               </div>
            )}
         </section>
      </div>
   );
}
