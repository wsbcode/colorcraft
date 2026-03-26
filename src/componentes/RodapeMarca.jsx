export default function RodapeMarca() {
   const anoAtual = new Date().getFullYear();

   return (
      <footer className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 shadow-md sm:p-6">
         <div className="flex flex-col gap-2 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold tracking-wide text-zinc-800">WBCODE</p>
            <a href="mailto:contato@wbcode.com.br" className="transition hover:text-cyan-700">
               wsbcontatos@gmail.com
            </a>
            <p>© {anoAtual} WBCODE. Todos os direitos reservados.</p>
         </div>
      </footer>
   );
}
