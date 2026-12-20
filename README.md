# MultiStock

Plataforma de gestão de produtos, estoque e vendas multicanal.

O **MultiStock** é uma aplicação web desenvolvida para centralizar o gerenciamento de produtos, acompanhar níveis de estoque e visualizar informações sobre vendas em diferentes canais.

O projeto foi desenvolvido como MVP, utilizando dados fictícios armazenados em arquivos JSON para simular as informações da aplicação.

## Funcionalidades

- **Dashboard:** visualização de indicadores gerais, incluindo quantidade de produtos, unidades em estoque, vendas e produtos com estoque baixo.
- **Produtos:** listagem e pesquisa de produtos cadastrados.
- **Detalhes do produto:** visualização de informações, preços, quantidade em estoque e canais associados.
- **Canais de venda:** acompanhamento dos produtos associados e da quantidade de unidades vendidas por canal.
- **Movimentações:** consulta e filtragem do histórico de entradas, saídas e ajustes de estoque.
- **Controle de estoque:** identificação de produtos com estoque normal, baixo ou zerado.
- **Responsividade:** interface adaptada para diferentes tamanhos de tela.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- CSS
- Lucide React

## Componentes reutilizáveis

A aplicação utiliza componentes reutilizáveis para manter a consistência visual e facilitar a organização do código.

- **Navbar:** navegação principal da aplicação, presente em todas as páginas.
- **PageHeader:** padroniza os títulos e cabeçalhos das páginas.
- **StatCard:** apresenta indicadores e métricas do dashboard e da página de canais.
- **Table:** componente de tabela utilizado para exibir produtos, movimentações e outras informações.
- **SearchBar:** campo de pesquisa utilizado nas páginas de produtos e movimentações.
- **StatusBadge:** apresenta visualmente a situação do estoque (normal, baixo ou zerado).
- **FeedbackAlert:** exibe mensagens de feedback, como erros e avisos.

## Navegação

A navegação entre as páginas é realizada com **React Router DOM**, utilizando rotas declaradas e os seguintes hooks:

- **useNavigate:** permite a navegação programática entre páginas, como o acesso aos detalhes de um produto.
- **useParams:** permite recuperar parâmetros dinâmicos da URL, como o ID do produto na página de detalhes.
- **useLocation:** permite acessar informações da localização atual e utilizar o estado de navegação para controlar o retorno à página anterior.

A aplicação também possui uma rota `*`, responsável por direcionar URLs não reconhecidas para uma página personalizada de erro 404.

## Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- Node.js: versão 22.12.0 ou superior.
- npm: gerenciador de pacotes do Node.js (instalado junto com o Node.js).

Para verificar as versões instaladas, execute:

```bash
node -v
npm -v

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/ApLucasDuarte/MultiStock.git
```

2. Acesse a pasta do projeto:

```bash
cd MultiStock
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse no navegador o endereço informado pelo Vite no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```text
src/
├── assets/
├── components/
├── layouts/
├── pages/
├── routes/
├── services/
├── styles/
├── App.jsx
└── main.jsx

public/
└── data/
    ├── products.json
    ├── channels.json
    ├── sales.json
    └── movements.json
```

## Dados da aplicação

O MultiStock não possui backend ou banco de dados. As informações utilizadas são fictícias e estão organizadas em arquivos JSON, disponibilizados na pasta `public/data/`.

A camada de serviços da aplicação utiliza requisições `fetch` para carregar esses dados e alimentar as páginas e componentes.

Os canais de venda são representados na aplicação, sem integração direta com plataformas externas.

## Objetivo do projeto

Este projeto foi desenvolvido como parte de uma atividade acadêmica de desenvolvimento Front-end Avançado, com o objetivo de aplicar conceitos de componentização, gerenciamento de estados, hooks, navegação com React Router, consumo de dados e construção de interfaces responsivas.

## Repositório

[GitHub - MultiStock](https://github.com/ApLucasDuarte/MultiStock)