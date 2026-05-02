# 🌟 Organizador Financeiro - Frontend

<div align="center">

![Angular](https://img.shields.io/badge/Angular-19+-red?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-Styling-pink?style=flat-square&logo=sass)
![Firebase](https://img.shields.io/badge/Firebase-Auth-orange?style=flat-square&logo=firebase)
![Material](https://img.shields.io/badge/Angular_Material-19+-purple?style=flat-square&logo=angular)

**Interface moderna e responsiva para gerenciamento financeiro pessoal**

_Dashboard Interativo - Transações - Categorias Coloridas - Relatórios_

</div>

---

## 📑 Índice

- [🚀 Início Rápido](#-início-rápido)
- [⚙️ Tecnologias](#️-tecnologias)
- [💻 Desenvolvimento](#-desenvolvimento)
- [📱 Funcionalidades](#-funcionalidades)
- [🎨 Sistema de Cores](#-sistema-de-cores)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto)
- [🔧 Configuração](#-configuração)
- [🏗️ Build e Deploy](#️-build-e-deploy)

---

## 🚀 Início Rápido

> **Pré-requisitos**: Node.js 18+, Angular CLI 19+, Backend rodando

```bash
# 1. Clone o repositório
git clone https://github.com/fsousanetto/organizador-financeiro.git
cd organizador-financeiro/frontend

# 2. Instale as dependências
npm install

# 3. Configure o ambiente
cp src/app/environments/environment.example.ts src/app/environments/environment.ts

# Edite src/app/environments/environment.ts com suas configurações:
- apiUrl: URL do backend (ex: http://localhost:3333/api)
- firebase: Configurações do Firebase
- googleClientId: ID do cliente Google OAuth

# 4. Inicie o servidor de desenvolvimento
npm start

# ou
ng serve

# 5. Acesse a aplicação
http://localhost:4200
```

### **⚠️ Importante:**

Certifique-se de que o **backend está rodando** antes de iniciar o frontend:

```bash
# Em outro terminal
cd ../backend
npm run dev  # Backend deve estar em http://localhost:3333
```

## ⚙️ Tecnologias

### 🎨 Frontend Stack

| **Tecnologia**   | **Versão** | **Descrição**            |
| ---------------- | ---------- | ------------------------ |
| Angular          | 19.x+      | Framework principal      |
| TypeScript       | 5.7.x      | Linguagem de programação |
| RxJS             | 7.8.x      | Programação reativa      |
| Angular Material | 19.x       | Componentes de UI        |
| SCSS             | Latest     | Pré-processador CSS      |

### 🔥 Integração e Autenticação

| **Tecnologia** | **Descrição**                      |
| -------------- | ---------------------------------- |
| Firebase Auth  | Login social com Google            |
| JWT Decode     | Decodificação de tokens JWT        |
| HTTP Client    | Comunicação com API REST           |
| Interceptors   | Manipulação automática de requests |

### 🔧 Ferramentas

| **Ferramenta** | **Descrição**                   |
| -------------- | ------------------------------- |
| Angular CLI    | Scaffolding e build do projeto  |
| Font Awesome   | Biblioteca de ícones vetoriais  |
| RxJS Operators | Manipulação de observables      |
| Angular Forms  | Implementação de Reactive Forms |

## 💻 Desenvolvimento

### 🔥 Servidor de Desenvolvimento

```bash
# Iniciar servidor local
npm start

# ou
ng serve

# Servidor com porta específica
ng serve --port 4200

# Servidor para rede local
ng serve --host 0.0.0.0

# Build em watch mode
ng build --watch
```

> 🌐 Acesso: [http://localhost:4200](http://localhost:4200)
> 🔄 Hot Reload: Ativado automaticamente

### 🛠️ Geração de Código

```bash
# Componentes standalone
ng generate component shared/components/meu-componente --standalone
# Serviços
ng generate service core/services/meu-servico
# Guards
ng generate guard core/guards/auth --implements CanActivate
# Interfaces
ng generate interface core/interfaces/meu-interface
```

## 📱 Funcionalidades

### 🎯 Funcionalidades Principais

✅ Dashboard

- Saldo atual em tempo real
- Total de receitas e despesas
- Últimas transações
- Histórico por categoria
- Cards visuais com cores

✅ Gestão de Transações

- Criar, visualizar, editar e deletar
- Filtro por tipo (receita/despesa)
- Filtro por categoria com cores
- Formatação de valores (R$)
- Data de transação customizável

✅ Categorização Inteligente

- 42+ categorias pré-configuradas
- Sistema de cores por grupo
- Filtros por tipo de transação
- Visualização diferenciada

✅ Autenticação Segura

- Login com email/senha
- Login com Google (Firebase OAuth2)
- Auto-refresh de tokens
- Guards de proteção de rotas
- Interceptor HTTP automático

✅ Perfil do Usuário

- Visualização de dados pessoais
- Informações profissionais
- Metas financeiras
- Configurações de interface

✅ Responsividade

- Mobile First Design
- Breakpoints adaptáveis
- Interface fluida em todos os dispositivos

### 🎨 Sistema de Cores

🎨 Categorias Coloridas

- O sistema utiliza cores específicas para melhor visualização:

📉 Despesas (Expenses)

- Habitação: Vermelho escuro (#c0392b)
- Transporte: Laranja (#e67e22)
- Alimentação: Amarelo dourado (#f39c12)
- Saúde: Rosa (#e91e63)
- Educação: Roxo (#9b59b6)
- Lazer: Azul (#3498db)
- Compras: Verde água (#16a085)
- Finanças: Cinza escuro (#34495e)
- Outros: Cinza claro (#95a5a6)

📈 Receitas (Income)

- Trabalho: Verde claro (#27ae60)
- Investimentos: Verde esmeralda (#2ecc71)
- Outros: Verde água (#16a085)

🎨 Componentes com Cores

- Dashboard Cards: Cores de fundo e bordas
- Transações Recentes: Badges coloridas
- Histórico: Indicação visual por categoria
- Modais: Preview de cores

### 📁 Estrutura do Projeto

```bash
frontend/
├── 📂 src/
│   ├── 📂 app/
│   │   ├── 📂 core/                    # Core da aplicação
│   │   │   ├── 📂 guards/              # Route guards (Auth)
│   │   │   ├── 📂 interceptors/        # HTTP interceptors
│   │   │   ├── 📂 interfaces/          # TypeScript interfaces
│   │   │   ├── 📂 services/            # Serviços Angular
│   │   │   │   ├── auth/               # Serviço de autenticação
│   │   │   │   ├── user/               # Serviço de usuário
│   │   │   │   └── utils/              # Utilitários
│   │   │   │       ├── category-labels.ts
│   │   │   │       └── category-colors.ts  # 🎨 Helper de cores
│   │   │   └── core.module.ts
│   │   ├── 📂 shared/                  # Componentes compartilhados
│   │   │   └── 📂 components/
│   │   │       ├── add-transaction-modal/
│   │   │       ├── balance-card/
│   │   │       ├── history-chart-card/
│   │   │       ├── recent-transactions-card/
│   │   │       ├── total-income-card/
│   │   │       ├── total-expense-card/
│   │   │       └── confirm-modal/
│   │   ├── 📂 pages/                   # Páginas da aplicação
│   │   │   ├── 🏠 home/                # Página inicial
│   │   │   ├── 📊 dashboard/           # Dashboard principal
│   │   │   ├── 💳 wallet/              # Carteira/Transações
│   │   │   ├── 👤 profile/             # Perfil do usuário
│   │   │   ├── 🔐 login/               # Tela de login
│   │   │   ├── 📝 register/            # Cadastro
│   │   │   ├── 🧭 menu/                # Menu lateral
│   │   │   ├── 📰 header/              # Cabeçalho
│   │   │   └── ❌ erro404/             # Página 404
│   │   ├── 🎨 app.component.*          # Componente raiz
│   │   ├── ⚙️ app.config.ts            # Configuração da app
│   │   └── 🛣️ app.routes.ts            # Rotas
│   ├── 📂 environments/                # Configurações de ambiente
│   │   ├── environment.ts              # Desenvolvimento
│   │   └── environment.example.ts      # Exemplo
│   ├── 🎨 styles.scss                  # Estilos globais
│   ├── 📄 index.html                   # HTML principal
│   └── 🚀 main.ts                      # Bootstrap
├── 📂 public/assets/img/               # Imagens e ícones
├── 📊 angular.json                     # Configuração Angular
├── 📦 package.json                     # Dependências
└── 📚 README.md                        # Este arquivo
```

## 🔧 Configuração

### 🌍 Ambiente de Desenvolvimento

```js
// src/app/environments/environment.ts

export const environment = {
  production: false,
  apiUrl: "http://localhost:3333/api",
  firebase: {
    projectId: "frontend-financeiro",
    appId: "1:99999999999:web:...",
    storageBucket: "frontend-financeiro.firebasestorage.app",
    apiKey: "AIzaSyClctxkJLnrr5...",
    authDomain: "frontend-financeiro.firebaseapp.com",
    messagingSenderId: "99999999999",
    measurementId: "G-7EBN6BM9T2",
  },
  googleClientId: "99999999999 -...apps.googleusercontent.com",
};
```

### 🔐 Rotas e Guardas

```js
// Rotas protegidas requerem autenticação
{  path: 'home',  loadComponent: () => import('./pages/home/home.component'),  canActivate: [AuthGuard]}

// Rotas públicas
{  path: 'auth/login',  loadComponent: () => import('./pages/login/login.component')}
```

### 🌐 Interceptor HTTP

```js
// Adiciona automaticamente o token JWT em todas as requisições

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
        }
      });
  }
  return next(req);
};
```

## 🏗️ Build e Deploy

### 📦 Build de Produção

```bash
# Build otimizado
ng build
```

## 🚀 Deploy Firebase

```bash
# Instalar Firebase CLI
npm install -g firebase-tools
# Login
firebase login
# Inicializar (se ainda não fez)
firebase init hosting
# Deploy
npm run build
# Build primeiro
firebase deploy
```

## 📊 Análise de Performance

```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun

# Bundle analyzer
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/*/stats.json
```

## 📚 Recursos Adicionais

### 🎨 Componentes Disponíveis

1. BalanceCardComponent - Exibe saldo atual
2. TotalIncomeCardComponent - Total de receitas
3. TotalExpenseCardComponent - Total de despesas
4. RecentTransactionsCardComponent - Últimas transações
5. HistoryChartCardComponent - Histórico por categoria
6. AddTransactionModalComponent - Criar transação
7. ConfirmModalComponent - Confirmação de ações

### 🔧 Serviços

1. AuthService - Autenticação e tokens
2. UserService - Gestão de usuários
3. WalletService - Transações e carteira

### 🛡️ Guards

- AuthGuard - Protege rotas que requerem autenticação

### 🔗 Interceptors

- AuthInterceptor - Adiciona token JWT automaticamente

## 🧪 Testes

```bash
# Executar testes unitários
ng test
# Executar testes em modo watchng test --watch
# Executar testes com coverage
ng test --code-coverage
# Executar testes uma vez (CI)
ng test --watch=false --browsers=ChromeHeadless
```

🎯 Melhorias Futuras
[ ] Gráficos interativos (Chart.js / ApexCharts)
[ ] Export de dados (PDF/Excel)
[ ] Filtros avançados por período
[ ] Meta de gastos mensais
[ ] Notificações push
[ ] Modo escuro
[ ] App PWA offline
[ ] Compartilhamento de relatórios

## 📋 Scripts Disponíveis

| **Script** | **Comando**                           | **Descrição**                 |
| ---------- | ------------------------------------- | ----------------------------- |
| Start      | `npm start`                           | Servidor de desenvolvimento   |
| Build      | `ng build`                            | Build padrão de produção      |
| Build Prod | `ng build --configuration production` | Build otimizado para produção |
| Test       | `ng test`                             | Executar testes unitários     |
| Test CI    | `ng test --watch=false`               | Testes automatizados (CI)     |

## 🤝 Contribuição

Contribuições são bem-vindas!

1. Fork o projeto
2. Crie uma branch (git checkout -b feature/nova-feature)
3. Commit (git commit -m 'feat: nova feature')
4. Push (git push origin feature/nova-feature)
5. Abra um Pull Request

Interface criada com 💜 por Francisco Moreira
