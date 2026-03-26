# ColorCraft

Site de paletas de cores desenvolvido com React + Vite (JavaScript) e Tailwind CSS.

A aplicação permite:

- Visualizar varias paletas com 3 a 5 cores
- Copiar codigos HEX individualmente
- Abrir visualizacao detalhada da paleta
- Copiar todas as cores da paleta de uma vez
- Gerar codigo automaticamente em CSS e Tailwind
- Gerar novas paletas aleatorias
- Receber feedback visual de copia ("Copiado!")

## Tecnologias

- React
- Vite
- Tailwind CSS
- lucide-react (icones)

## Estrutura do projeto

```bash
colorcraft/
  public/
    favicon.svg
  src/
    componentes/
      BotaoCopiar.jsx
      Cor.jsx
      DetalhesPaleta.jsx
      Paleta.jsx
    dados/
      paletasIniciais.js
    utilidades/
      paletas.js
    App.jsx
    index.css
    main.jsx
  .gitignore
  eslint.config.js
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
```

## Como rodar

1. Instale as dependencias:

```bash
npm install
```

2. Rode em ambiente de desenvolvimento:

```bash
npm run dev
```

3. Gere build de producao:

```bash
npm run build
```

## Observacoes

- Projeto totalmente frontend (sem backend).
- Interface em portugues (Brasil).
- Tema exclusivamente claro (sem modo escuro).
