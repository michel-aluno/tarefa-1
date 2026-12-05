# Tarefa 1 — Primeira aplicação React

Aplicação introdutória para praticar JSX, componentes funcionais, props e listas.

**Tecnologia:** React com Vite.

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite. Para verificar a compilação, execute `npm run build`.

## Funcionamento

`App` usa um Fragment como raiz e reúne `Header`, `Card`, `Lista` e `Footer`. O `Card` recebe título e descrição por props. A `Lista` recebe strings e as renderiza com `.map()`, usando cada string única como `key`.

## Reflexão

Na abordagem imperativa, o JavaScript descreve os passos para encontrar e alterar elementos do DOM. Na abordagem declarativa do React, descrevemos a interface desejada para os dados atuais, e o React faz as alterações necessárias. O Virtual DOM permite comparar a representação anterior com a nova e atualizar no DOM real somente o que mudou. Isso pode reduzir o trabalho de atualização, embora não garanta melhor desempenho em todos os casos.
