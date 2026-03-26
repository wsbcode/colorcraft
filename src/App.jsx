import { useMemo, useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import Paleta from "./componentes/Paleta";
import DetalhesPaleta from "./componentes/DetalhesPaleta";
import RodapeMarca from "./componentes/RodapeMarca";
import { paletasIniciais } from "./dados/paletasIniciais";
import { gerarPaletaAleatoria } from "./utilidades/paletas";

function App() {
   const [paletas, setPaletas] = useState(paletasIniciais);
   const [paletaSelecionada, setPaletaSelecionada] = useState(null);
   const [mensagemGeracao, setMensagemGeracao] = useState("");

   const proximoId = useMemo(() => {
      if (paletas.length === 0) {
         return 1;
      }

      return Math.max(...paletas.map((paleta) => paleta.id)) + 1;
   }, [paletas]);

   const gerarNovaPaleta = () => {
      const novaPaleta = gerarPaletaAleatoria(proximoId);
      setPaletas((listaAnterior) => [novaPaleta, ...listaAnterior]);
      setMensagemGeracao("Nova paleta gerada com sucesso!");
      setTimeout(() => setMensagemGeracao(""), 1400);
   };

   return (
      <main className="relative overflow-hidden bg-zinc-50 pb-12">
         <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-cyan-100/60 via-white to-transparent" />
         <div className="pointer-events-none absolute -left-16 top-16 h-52 w-52 rounded-full bg-amber-100/70 blur-3xl" />
         <div className="pointer-events-none absolute -right-10 top-20 h-56 w-56 rounded-full bg-emerald-100/70 blur-3xl" />

         <div className="relative mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
            <header className="mb-8 rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-lg backdrop-blur sm:p-8">
               <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                     <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700">
                        <Sparkles size={14} />
                        ColorCraft
                     </p>
                     <h1 className="font-titulo text-3xl font-semibold text-zinc-900 sm:text-4xl">
                        Descubra paletas perfeitas para seu projeto
                     </h1>
                     <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">
                        Explore combinações de cores, copie códigos em HEX, CSS e Tailwind e acelere
                        a criação de interfaces modernas.
                     </p>
                  </div>

                  <button
                     type="button"
                     onClick={gerarNovaPaleta}
                     className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                     <RefreshCw size={16} />
                     Gerar paleta aleatória
                  </button>
               </div>

               {mensagemGeracao && (
                  <p className="mt-4 inline-flex rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 [animation:entrada_0.25s_ease-out]">
                     {mensagemGeracao}
                  </p>
               )}
            </header>

            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
               {paletas.map((paleta) => (
                  <div key={paleta.id} className="[animation:entrada_0.3s_ease-out]">
                     <Paleta paleta={paleta} aoSelecionar={setPaletaSelecionada} />
                  </div>
               ))}
            </section>

            <RodapeMarca />
         </div>

         {paletaSelecionada && (
            <DetalhesPaleta
               paleta={paletaSelecionada}
               aoFechar={() => setPaletaSelecionada(null)}
            />
         )}
      </main>
   );
}

export default App;
