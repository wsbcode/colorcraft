export default function BotaoCopiar({ texto, aoClicar, copiado = false, classe = "" }) {
   return (
      <button
         type="button"
         onClick={aoClicar}
         className={`rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 ${classe}`}
      >
         {copiado ? "Copiado!" : texto}
      </button>
   );
}
