# Sistema Oficina

**Desenvolvimento:** Fellipe Lima

ERP com foco em oficina de motos (cadastro de motos com placa e cilindrada), com clientes, veiculos, pecas, estoque, ordens de servico e emissao de nota (fluxo simulado).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Prisma ORM + PostgreSQL
- Autenticacao por sessao (cookie httpOnly assinado com JWT), baseada no modelo `User`

## Status do projeto

**Implementado:** clientes, veiculos, pecas, estoque (com movimentacoes), ordens de servico (itens de servico/peca com baixa automatica de estoque), configuracao fiscal da empresa, emissao de nota (fluxo simulado, sem integracao real com provedor fiscal ainda), autenticacao e controle de acesso por perfil (`UserRole`).

**Nao implementado ainda:** dashboard, financeiro (contas a pagar/receber), tela de compras/fornecedores, backup, PWA, app desktop, integracao fiscal real (NF-e/NFS-e).

## Como rodar localmente

```bash
npm install
cp .env.example .env
# edite DATABASE_URL, DIRECT_URL, AUTH_SECRET e ADMIN_DEFAULT_PASSWORD
npm run db:migrate      # aplica as migrations no banco local
npm run db:seed         # cria o usuario admin@oficina.local
npm run dev
```

Login inicial: **admin@oficina.local**, com a senha definida em `ADMIN_DEFAULT_PASSWORD`.

## Modelo de dados

`prisma/schema.prisma` contem: `User`, `Customer`, `Vehicle`, `ServiceCatalog`, `Supplier`, `Part`, `StockMovement`, `Purchase`/`PurchaseItem`, `ServiceOrder`/`ServiceOrderItem`/`ServiceOrderApproval`, `Payment`, `FiscalInvoice`, `CompanyProfile`.

## Autenticacao

- Login em `/login` (email + senha); sessao guardada em cookie httpOnly assinado (JWT via `jose`, segredo em `AUTH_SECRET`).
- Todas as rotas exigem login, exceto `/login` e `/api/health` (ver `src/proxy.ts`, o arquivo de Proxy do Next.js 16 — sucessor do antigo `middleware.ts`).
- `/configuracoes/fiscal` exige perfil `ADMIN` ou `GERENTE` (`src/lib/auth.ts#requireRole`).
- Senhas com hash `bcrypt` (custo 12).

## Emissao de nota

- `src/lib/fiscal-provider.ts` valida os pre-requisitos (certificado, provedor) e retorna uma resposta **simulada**; nao ha integracao real com nenhum provedor de NF-e/NFS-e ainda.
- Tela de impressao em `/fiscal/[id]/imprimir`.

## Deploy no Vercel

1. Crie um Postgres compativel com serverless: [Neon](https://neon.tech), [Supabase](https://supabase.com) ou Vercel Postgres.
   - Neon/Supabase: use a connection string com pooling em `DATABASE_URL` e a direta (sem pooler) em `DIRECT_URL`. Sem pooler, use a mesma URL nas duas.
2. No projeto Vercel, configure as variaveis de ambiente (Settings → Environment Variables): `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET` (gere com `openssl rand -base64 32`), `ADMIN_DEFAULT_PASSWORD`.
3. Rode as migrations e o seed contra o banco de producao (com `.env` local apontando para ele):
   ```bash
   npm run db:migrate:deploy
   npm run db:seed
   ```
4. Faca o deploy (import do repositorio no Vercel, ou `vercel --prod`). O build roda `prisma generate && next build` automaticamente (ver `package.json`).
5. Depois do primeiro deploy, faca login como `admin@oficina.local` e troque a senha se `ADMIN_DEFAULT_PASSWORD` foi usada apenas como valor temporario.

Health check para monitoramento: `GET /api/health` (publico, testa a conexao com o banco).

## Roadmap

1. Dashboard operacional (OS por status, pecas abaixo do minimo, prazos).
2. Financeiro: contas a pagar/receber, pagamentos da OS.
3. Compras e recebimento de pecas com atualizacao de custo/estoque.
4. Integracao fiscal real (NF-e/NFS-e) via provedor (Focus NFe, Tecnospeed, PlugNotas).
5. Catalogo de servicos tipicos de moto e checklist de recepcao/entrega.
6. Historico por chassi e alertas de revisao por km/tempo.
