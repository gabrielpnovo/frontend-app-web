# Projeto Frontend - Aplicação Web de Gestão de Produção

Este projeto foi desenvolvido como parte da **Pós-Graduação em Engenharia de Software**, com o objetivo de aplicar boas práticas de **engenharia de software para web** em um sistema moderno de gestão de produtos e ordens de produção.

A aplicação permite o **gerenciamento de produtos**, a **criação de ordens de produção** e a **visualização de indicadores de estoque** por meio de um **painel interativo (Dashboard)**.

---

Índice

1. [ Tecnologias Utilizadas](#-tecnologias-utilizadas)  
2. [ Estrutura do Projeto](#-estrutura-do-projeto)  
3. [ Funcionalidades Principais](#️-funcionalidades-principais)  
   - [ Dashboard](#-1-dashboard)  
   - [ Produtos](#-2-produtos)  
   - [ Ordem de Produção](#-3-ordem-de-produção)  
4. [ Como Executar o Projeto](#️-como-executar-o-projeto)  
5. [ Boas Práticas Adotadas](#-boas-práticas-adotadas)  

O projeto foi desenvolvido utilizando o ecossistema **React + Node**, aliado a bibliotecas modernas para otimizar produtividade e experiência visual:

- **React** — construção da interface e gerenciamento de componentes.  
- **Node.js** — ambiente de execução para integração e scripts.  
- **Material UI (MUI)** — biblioteca de componentes para garantir consistência visual e produtividade no design.  
- **Recharts** — para visualização de dados e criação de gráficos interativos no dashboard.

---

## Estrutura do Projeto

A estrutura foi organizada seguindo boas práticas de separação de responsabilidades entre **camadas de contexto, controle, modelo e visualização (MVC adaptado ao frontend)**:

```
frontend-tarefa1-projeto-desenvolvimento-webapp
└── src
├── context
│ ├── CategoriaContext.js # Contexto global para categorias
│ └── ProdutoContext.js # Contexto global para produtos
│
├── controllers
│ ├── CategoriaController.js # Lógica de controle das categorias
│ ├── OrdemProducaoController.js # Lógica de controle das ordens de produção
│ └── ProdutoController.js # Lógica de controle dos produtos
│
├── models
│ ├── CategoriaModel.js # Estrutura de dados da categoria
│ ├── OrdemProducaoModel.js # Estrutura de dados da ordem de produção
│ └── ProdutoModel.js # Estrutura de dados do produto
│
└── view
├── components
│ ├── Charts
│ │ └── GraficoEstoque.js # Gráfico de estoque (Recharts)
│ └── Form
│ ├── LoginForm.js # Formulário de login
│ ├── LoginSuccess.js # Tela pós-login
│ ├── OrdensDeProducaoForm.js # Criação de ordens de produção
│ └── ProductForm.js # Criação de novos produtos
│
├── Layout
│ ├── Layout.js # Layout base da aplicação
│ └── Sidebar.js # Barra lateral de navegação
│
└── pages
├── Dashboard.js # Página inicial com tabela de Produtos e gráfico com os produtos existentes
├── Login.js # Página de autenticação
├── OrdensDeProducao.js # Página de criação de ordens de produção
└── Products.js # Página de cadastro de produtos
```


---

## Funcionalidades Principais

### 1. Dashboard
- Exibe os **produtos cadastrados** e seus respectivos níveis de estoque.  
- Utiliza **Recharts** para visualização gráfica da situação atual do estoque.  

### 2. Produtos
- Permite o **cadastro de novos produtos**, incluindo nome, descrição, categoria, preço e níveis de estoque (mínimo, atual e máximo).  
- Interface construída com **Material UI**, garantindo responsividade e boa usabilidade.  

### 3. Ordem de Produção
- Possibilita a **criação de ordens de produção** que impactam diretamente o **estoque atual** dos produtos.  
- Controla o fluxo de entrada e saída de produtos de forma simples e intuitiva.  

---

## Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)  
- Gerenciador de pacotes **npm**

### Passos para execução

```bash
# 1. Clonar o repositório
git clone https://github.com/gabrielpnovo/frontend-tarefa1-projeto-desenvolvimento-webapp.git

# 2. Acessar o diretório do projeto
cd frontend-tarefa1-projeto-desenvolvimento-webapp

# 3. Instalar as dependências
npm install

# 4. Rodar o projeto em modo desenvolvimento
npm run start

A aplicação será iniciada em:
http://localhost:3000

```bash

## Boas Práticas Adotadas

# Separação clara de responsabilidades (Context / Controller / Model / View).

# Componentização e reutilização de elementos visuais.

# Uso de Context API para gerenciamento de estado global.

# Estilo consistente e responsivo com Material UI.

# Código limpo e organizado, visando legibilidade e manutenção futura.
