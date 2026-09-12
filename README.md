# 🍔 [NOME DO PROJETO]

Um cardápio digital interativo desenvolvido em React que permite aos clientes escolherem itens por categoria, gerenciarem um carrinho de compras e enviarem o pedido pronto e formatado diretamente para o WhatsApp do estabelecimento.

## 🚀 Funcionalidades

* **Filtro de Categorias:** Navegação dinâmica entre diferentes tipos de produtos (hambúrgueres, pizzas, açaí, etc).
* **Carrinho Inteligente:** Adição de itens, controle de quantidade (botões de + e -) e remoção direta (lixeira).
* **Cálculo Automático:** O valor total do pedido é atualizado em tempo real.
* **Integração com WhatsApp:** Ao finalizar, o sistema gera uma mensagem formatada com todos os itens, quantidades e valor total, abrindo diretamente no WhatsApp da loja.

## 🛠️ Tecnologias Utilizadas

* **React:** Construção da interface e gerenciamento de estado (`useState`).
* **Styled-Components:** Estilização dos componentes e estruturação de layout flexível (CSS-in-JS).
* **JavaScript (ES6+):** Lógica de manipulação de dados e cálculos.

## 🧠 O que consolidei neste projeto?

Este projeto foi fundamental para colocar em prática conceitos importantes do desenvolvimento Front-end, como:
* **Manipulação de Arrays em Objetos:** Uso intenso de métodos funcionais como `.map()`, `.filter()`, `.reduce()` e `.find()` para gerenciar as regras de negócio do carrinho de compras.
* **Imutabilidade no React:** Atualização de estados complexos (arrays de objetos) garantindo a integridade dos dados originais.
* **Renderização Condicional:** Exibição de componentes e mensagens específicas com base no estado do carrinho (ex: aviso de "carrinho vazio").
* **APIs Nativas e Integração:** Uso do `Intl.NumberFormat` para formatação de moeda (PT-BR) e `encodeURIComponent` para envio de mensagens via URL do WhatsApp.

## 💻 Como rodar o projeto localmente

1. Clone este repositório:
   ```bash
   git clone [https://github.com/SEU-USUARIO/nome-do-repositorio.git](https://github.com/SEU-USUARIO/nome-do-repositorio.git)