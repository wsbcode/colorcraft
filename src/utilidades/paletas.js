// Gera um valor hexadecimal aleatorio.
export function gerarCorHex() {
   const valor = Math.floor(Math.random() * 0xffffff);
   return `#${valor.toString(16).padStart(6, "0").toUpperCase()}`;
}

// Gera uma paleta com 3 a 5 cores.
export function gerarPaletaAleatoria(id) {
   const quantidadeCores = Math.floor(Math.random() * 3) + 3;
   const cores = Array.from({ length: quantidadeCores }, gerarCorHex);

   return {
      id,
      nome: `Paleta ${String(id).padStart(2, "0")}`,
      cores,
   };
}

// Gera varias paletas para preencher a tela inicial.
export function gerarVariasPaletas(total = 8) {
   return Array.from({ length: total }, (_, indice) => gerarPaletaAleatoria(indice + 1));
}

export function gerarCodigoCss(cores) {
   const linhas = cores.map((cor, indice) => {
      const nomes = ["primaria", "secundaria", "destaque", "apoio", "neutra"];
      return `  --cor-${nomes[indice] ?? `extra-${indice + 1}`}: ${cor};`;
   });

   return `:root {\n${linhas.join("\n")}\n}`;
}

export function gerarCodigoTailwind(cores) {
   const linhas = cores.map((cor, indice) => {
      const nomes = ["primaria", "secundaria", "destaque", "apoio", "neutra"];
      return `      ${nomes[indice] ?? `extra${indice + 1}`}: '${cor}',`;
   });

   return `theme: {\n  extend: {\n    colors: {\n${linhas.join("\n")}\n    }\n  }\n}`;
}
