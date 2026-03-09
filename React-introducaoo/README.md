# Projeto de Introdução a React

Este repositório é um exemplo didático para iniciantes em React, criado com o bundler
[Vite](https://vitejs.dev/). Ele contém componentes simples e demonstrações de funcionalidades
básicas, como estado (`useState`), renderização de listas e estilização via CSS.

## Funcionalidades incluídas

- Configuração inicial com Vite e React
- Componentes funcionais (`Header`, `Footer`, `BotaoContador`, `Prato`, `Bebida`)
- Controle de estado para um contador com botões de aumentar, diminuir e resetar
- Uso de `map` para renderizar arrays de dados
- Estilização de componentes com CSS (incluindo animações e layout flex)
- Pequena biblioteca de emojis para ilustrar itens na interface

## Como rodar localmente

```bash
git clone <URL-do-repositório>
cd React-introducaoo
npm install
npm run dev
```

Acesse `http://localhost:5173` para visualizar a aplicação.

## Estrutura de pastas

```
React-introducaoo/
├── public/               # arquivos estáticos
├── src/
│   ├── assets/           # imagens e recursos
│   ├── components/       # todos os componentes React
│   ├── App.jsx           # componente principal
│   ├── main.jsx          # ponto de entrada do React
│   └── index.css         # estilos globais
├── index.html            # página HTML base
├── package.json          # dependências e scripts
└── vite.config.js        # configuração do Vite
```

## Licença

Projeto educacional, livre para uso e modificações.

---

> Desenvolvido com 💙 enquanto aprendemos React!
