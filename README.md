![Banner ColorCraft](https://capsule-render.vercel.app/api?type=waving&height=220&color=0:06B6D4,100:F59E0B&text=ColorCraft&fontAlignY=40&desc=Gerador%20de%20paletas%20em%20React%20%2B%20Tailwind&descAlignY=60&fontColor=ffffff)

# ColorCraft

Projeto frontend criado com React, Vite e Tailwind CSS para ajudar na escolha de paletas de cores para interfaces digitais.

## Sobre o projeto

O ColorCraft foi desenvolvido como uma ferramenta prática para encontrar e organizar combinações de cores de forma rápida.

Além de exibir paletas visuais, o projeto permite copiar códigos prontos em HEX, CSS e Tailwind, facilitando o uso direto em sites e aplicações.

## O que foi feito

- Interface moderna, clara, responsiva e totalmente em português (Brasil)
- Grade com várias paletas contendo entre 3 e 5 cores
- Cópia individual de cada cor no formato HEX
- Visualização detalhada ao clicar em uma paleta
- Botão para copiar todas as cores de uma vez
- Geração automática de código CSS padrão
- Geração automática de código para Tailwind CSS
- Botão para criar novas paletas aleatórias
- Feedback visual de cópia com mensagem Copiado
- Rodapé com marca WBCODE, e-mail de contato e copyright

## Tecnologias utilizadas

- React
- Vite
- JavaScript (sem TypeScript)
- Tailwind CSS
- Lucide React (ícones)

## Estrutura principal

- src/componentes: componentes reutilizáveis da interface
- src/dados: dados iniciais das paletas
- src/utilidades: funções de geração de paletas e códigos
- src/App.jsx: estrutura principal da página

## Motivação

Criei este projeto para resolver uma dor pessoal: eu mesmo não tenho tanta criatividade para design em alguns momentos.

A ideia foi construir uma ferramenta simples e objetiva para me ajudar a gerar combinações de cores melhores, mais rápido, e ao mesmo tempo praticar desenvolvimento frontend com foco em interface limpa e usabilidade.

## Marca

Projeto assinado por WBCODE.

Contato: wsbcontatos@gmail.com

## Como rodar localmente

1. Instale as dependências:

npm install

2. Rode o projeto em desenvolvimento:

npm run dev

3. Gere a versão de produção:

npm run build

## Publicar no GitHub Pages (automático)

Este projeto agora possui deploy automático com GitHub Actions no arquivo .github/workflows/deploy-pages.yml.

1. No repositório do GitHub, abra Settings > Pages.

2. Em Build and deployment, selecione:

- Source: GitHub Actions

3. Faça push na branch main.

4. Acompanhe o workflow em Actions até finalizar com sucesso.

5. URL esperada do projeto:

https://wsbcode.github.io/colorcraft/

## Deploy manual (alternativa)

Se preferir, ainda é possível publicar manualmente com:

npm run deploy

## Resultado

O projeto entrega uma base funcional para consulta de paletas e reaproveitamento rápido de cores em projetos reais, com foco em simplicidade, clareza visual e produtividade.
