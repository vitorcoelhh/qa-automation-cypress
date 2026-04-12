# QA Automation Portfolio | Cypress

Projeto de automação E2E com Cypress estruturado com boas práticas para portfólio profissional em QA.

## Objetivo

Demonstrar uma base de automação web com foco em:

- organização por camadas
- reutilização de código
- comandos customizados
- Page Object Model
- dados centralizados em fixtures
- execução local e em CI

## Tecnologias

- Cypress
- JavaScript
- Node.js
- GitHub Actions

## Aplicação testada

Os cenários utilizam o ambiente público de demonstração:

- https://www.saucedemo.com/

## Estrutura do projeto

```bash
qa-cypress-portfolio/
├── .github/
│   └── workflows/
│       └── cypress.yml
├── cypress/
│   ├── e2e/
│   │   ├── auth/
│   │   │   └── login.cy.js
│   │   └── cart/
│   │       └── cart.cy.js
│   ├── fixtures/
│   │   └── users.json
│   └── support/
│       ├── commands.js
│       ├── e2e.js
│       └── pages/
│           ├── InventoryPage.js
│           └── LoginPage.js
├── cypress.config.js
├── package.json
└── README.md
```

## Cenários automatizados

### Autenticação
- login com credenciais válidas
- validação de mensagem de erro para senha inválida

### Carrinho
- adicionar produto ao carrinho
- validar item adicionado
- remover produto do carrinho

## Padrões aplicados

### 1. Page Object Model
As interações principais da interface foram encapsuladas em páginas específicas, melhorando legibilidade e manutenção.

### 2. Custom Commands
Comandos reutilizáveis foram centralizados em `commands.js`, reduzindo duplicação.

### 3. Test Data Management
Os dados de teste foram organizados em `fixtures`, facilitando manutenção e futura expansão.

### 4. CI Pipeline
Foi adicionada uma pipeline simples com GitHub Actions para execução automática dos testes em push e pull request.

## Como executar localmente

### Instalar dependências

```bash
npm install
```

### Executar interface do Cypress

```bash
npm run cy:open
```

### Executar em modo headless

```bash
npm run cy:run
```

### Executar no Chrome

```bash
npm run cy:run:chrome
```

## Diferenciais deste projeto

- estrutura preparada para escalar
- separação clara entre testes, páginas e dados
- legibilidade para revisão técnica
- pipeline inicial de integração contínua
- foco em boas práticas de automação web

## Observação

Este repositório foi criado para fins de estudo, demonstração técnica e apresentação profissional de automação de testes.
trigger actions
