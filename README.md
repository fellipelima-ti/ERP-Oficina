# Sistema de Oficina Mecanica

Base de um sistema completo para oficina mecanica com foco em:

- cadastros operacionais;
- ordem de servico completa;
- controle de pecas e estoque;
- compras e financeiro;
- relatorios de gestao.

## Stack inicial

- Next.js (App Router) + TypeScript
- Prisma ORM
- PostgreSQL

## Modelo de banco ja criado

O arquivo `prisma/schema.prisma` inclui as entidades:

- `User`
- `Customer`
- `Vehicle`
- `Supplier`
- `ServiceCatalog`
- `Part`
- `StockMovement`
- `Purchase` e `PurchaseItem`
- `ServiceOrder`, `ServiceOrderItem` e `ServiceOrderApproval`
- `Payment`

## Como rodar localmente

1. Instale dependencias:

```bash
npm install
```

2. Copie variaveis de ambiente:

```bash
copy .env.example .env
```

3. Ajuste o `DATABASE_URL` no `.env`.

4. Gere o client Prisma e rode migracao:

```bash
npm run db:generate
npm run db:migrate
```

5. Opcional: criar usuario admin inicial:

```bash
npm run db:seed
```

6. Inicie a aplicacao:

```bash
npm run dev
```

## Proximos passos de implementacao

1. Autenticacao e perfis de acesso.
2. Cadastro de clientes e veiculos.
3. Fluxo de abertura e aprovacao de OS.
4. Movimento de estoque por compra e por OS.
5. Financeiro da OS e relatorios.

## Emissao de nota e impressao

O projeto ja possui:

- geracao de nota vinculada a OS;
- tela de impressao da nota;
- cadastro de configuracao fiscal da empresa em `/configuracoes/fiscal`.

Para emissao oficial de NF-e/NFS-e em ambiente real, configure:

- dados da empresa emitente (CNPJ/IE/endereco);
- certificado digital A1 (caminho + senha);
- provedor fiscal/API.
