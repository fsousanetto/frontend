# 📌 To-Do List: Controle de Cartões e Parcelas no App Financeiro (AngularJS)

## 📁 1. Modelagem de Dados

- [ ] Criar modelo de **Cartão de Crédito**
  - `id`
  - `nomeCartao`
  - `bandeira`
  - `limite`
  - `diaFechamento`
  - `diaVencimento`
- [ ] Atualizar modelo de **Gasto com Cartão**
  - `idCartao`
  - `descricao`
  - `valorTotal`
  - `parcelas`
  - `parcelasPagas`
  - `dataCompra`

---

## 🧠 2. Controller AngularJS

- [ ] Criar `$scope.cartoes` com lista de cartões cadastrados
- [ ] Criar `$scope.gastosCartao` com associação ao cartão (`idCartao`)
- [ ] Função para calcular parcelas em aberto: `parcelasRestantes = parcelas - parcelasPagas`
- [ ] Função para buscar nome do cartão via `idCartao`
- [ ] Função para marcar parcela como paga (incrementa `parcelasPagas`)

---

## 🖼️ 3. Interface de Cadastro

- [ ] Página ou modal para **cadastrar novo cartão**
- [ ] Formulário com campos:
  - Nome do cartão
  - Bandeira (dropdown)
  - Limite
  - Dia de fechamento
  - Dia de vencimento
- [ ] Botão para salvar e adicionar ao `$scope.cartoes`

---

## 📋 4. Interface de Gastos com Cartão

- [ ] Formulário para adicionar gasto:
  - Descrição
  - Valor total
  - Parcelas
  - Data da compra
  - Seleção do cartão (dropdown com `$scope.cartoes`)
- [ ] Exibir lista de gastos com:
  - Nome do cartão
  - Parcelas pagas / totais
  - Parcelas em aberto
  - Barra de progresso

---

## 📊 5. Visualização e Filtros

- [ ] Filtro por cartão específico
- [ ] Filtro por mês de compra
- [ ] Filtro por parcelas em aberto
- [ ] Indicador de limite utilizado por cartão

---

## 🔐 6. Validações e Segurança

- [ ] Validar se gasto não ultrapassa limite do cartão
- [ ] Validar campos obrigatórios no cadastro
- [ ] Prevenir duplicidade de cartões

---

## 💾 7. Persistência (opcional)

- [ ] Salvar dados no banco de dados
- [ ] Função para carregar dados salvos ao iniciar app

---

## 🌟 8. Extras para Evoluir

- [ ] Notificações de vencimento de fatura
- [ ] Gráfico de uso por cartão
- [ ] Exportar gastos por cartão em CSV

## Estrutura do modelo para o banco de dados

```bash
model Cartao {
  id             Int             @id @default(autoincrement())
  nomeCartao     String
  bandeira       String
  limite         Float
  diaFechamento  Int
  diaVencimento  Int
  gastos         GastoCartao[]   // Relacionamento 1:N
}

model GastoCartao {
  id             Int       @id @default(autoincrement())
  descricao      String
  valorTotal     Float
  parcelas       Int
  parcelasPagas  Int
  dataCompra     DateTime
  cartaoId       Int
  cartao         Cartao    @relation(fields: [cartaoId], references: [id])
}
```

## 🗃️ 1. Modelagem com Prisma

- [x] Criar modelo `Cartao` com campos básicos
- [x] Criar modelo `GastoCartao` com relação ao cartão
- [ ] Rodar `npx prisma migrate dev` para aplicar migração
- [ ] Rodar `npx prisma generate` para atualizar client

---

## 🔌 2. CRUD com Prisma Client

### Cartões

- [ ] `getCartoes()` – Buscar todos os cartões
- [ ] `createCartao(data)` – Criar novo cartão
- [ ] `updateCartao(id, data)` – Atualizar cartão
- [ ] `deleteCartao(id)` – Remover cartão

### Gastos

- [ ] `getGastos()` – Buscar todos os gastos com cartão
- [ ] `createGasto(data)` – Criar novo gasto
- [ ] `updateGasto(id, data)` – Atualizar gasto (ex: marcar parcela paga)
- [ ] `deleteGasto(id)` – Remover gasto

---

## 🔄 3. API REST (Express + Prisma)

- [ ] Criar rotas REST para cartões e gastos
- [ ] Usar Prisma Client nas rotas
- [ ] Tratar erros e validações
- [ ] Habilitar CORS para integração com AngularJS

---

## 🌐 4. Integração com AngularJS

- [ ] Criar serviços AngularJS (`$http`) para consumir a API
  - `CartaoService`
  - `GastoService`
- [ ] Atualizar controllers para usar dados da API
- [ ] Exibir cartões e gastos com parcelas pagas/em aberto

---

## 🧪 5. Testes e Deploy

- [ ] Testar rotas com Postman
- [ ] Criar seed de dados com `prisma db seed`
- [ ] Configurar banco PostgreSQL em produção
- [ ] Automatizar backup e monitoramento
