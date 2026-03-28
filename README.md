# Sistema Oficina

**Desenvolvimento:** Fellipe Lima

ERP com foco em **oficina de motos** (cadastro de motos com placa e cilindrada), incluindo:

- cadastros (clientes, motos, fornecedores, servicos e pecas);
- ordem de servico completa;
- controle de pecas e estoque;
- compras e financeiro;
- relatorios e dashboard.

## Stack inicial

- Next.js (App Router) + TypeScript
- Tailwind CSS v3 + PostCSS
- Prisma ORM
- PostgreSQL

## Documentacao

- **Cliente final (instalar e usar, sem jargão técnico):** **`docs/INSTALACAO_CLIENTE.md`**
- **App Windows (instalador “tudo junto”: .exe, Node + PostgreSQL embutidos, ícone, licença NSIS, tela de carregamento):** **`docs/INSTALADOR_WINDOWS.md`**
- **Instalacao, ambiente, migracoes, atalho Windows, troubleshooting:** **`docs/IMPLEMENTADOR.md`**
- Roteiro comercial (implantacao, juridico minimo, onboarding): **`docs/`** (`COMERCIALIZACAO.md`, `ONBOARDING_CLIENTE.md`, modelos — **revise com advogado**)

## Producao e mercado

- Historico de releases: **`CHANGELOG.md`**
- Checklist, seguranca, deploy e Docker: **`PRODUCTION.md`** (complementa **`docs/IMPLEMENTADOR.md`**)
- CI: **`.github/workflows/ci.yml`** (lint, testes Vitest, `prisma migrate deploy` em Postgres efemero, build)
- Migracoes em producao: **`npm run db:migrate:deploy`**
- Health: `GET /api/health`
- Paginas publicas: `/privacidade`, `/termos` (personalize antes do lancamento)
- E-mail (opcional): variaveis `SMTP_*` no `.env` — aviso ao cliente quando a OS e **finalizada** (cliente com e-mail cadastrado)

## Nome no painel administrativo

Opcional no `.env`: `NEXT_PUBLIC_OFICINA_NOME` e `NEXT_PUBLIC_OFICINA_LOGO` (URL da imagem) — **sobrescritos** pelo que salvar em **`/configuracoes/aparencia`** (Administrador/Gerente): nome da empresa e upload ou URL da logomarca; aparecem no hub (`/`), login e menu das demais telas.

## Compras e estoque

- **`/compras`** — lista de compras; **`/compras/nova`** registra fornecedor + itens; **`/compras/[id]`** detalhe.
- Cada compra (status **CONFERIDA**) gera `StockMovement` tipo ENTRADA, referência `Purchase`, atualiza **quantidade** e **custo** (`costPrice`) da peça.
- **Estorno** na tela da compra: compra → **CANCELADA**, saídas de estoque (exige saldo suficiente); **custo da peça não** é revertido automaticamente. **Somente perfis Administrador e Gerente** podem **estornar** e **marcar como pago ao fornecedor**.
- **Vencimento** (`dueDate`) e **pago ao fornecedor** (`paidAt`): na nova compra e no **Financeiro** (contas a pagar). Não dá para estornar compra já marcada como paga.

## Checklist moto (OS)

- No detalhe da **OS** (`/os/[id]`): checklist **recepção** e **entrega** (JSON `checklistMoto`), salvo com auditoria `UPDATE_OS_CHECKLIST`.

## Cadastro de motos (rotas)

- Tela principal: **`/motos`** (nova moto: `/motos/novo`, edição: `/motos/[id]/editar`).
- **`/veiculos` e subrotas redirecionam com 308** para `/motos` (links antigos continuam funcionando).

## Modelo de banco ja criado

O arquivo `prisma/schema.prisma` inclui as entidades:

- `User`
- `Customer`
- `Vehicle` (moto: placa, marca, modelo, **cilindrada `engineCc`**, hodometro, etc.)
- `ServiceCatalog` (tela **`/servicos`**)
- `Supplier` (tela **`/fornecedores`**)
- `Part`
- `StockMovement`
- `Purchase` e `PurchaseItem`
- `ServiceOrder`, `ServiceOrderItem` e `ServiceOrderApproval`
- `Payment`

## Como rodar (resumo)

Passo a passo completo (Windows, `npm.cmd`, migracoes P3009/P3018, atalho, seed, producao): **`docs/IMPLEMENTADOR.md`**.

Resumo rapido:

```bash
npm install
copy .env.example .env
# edite DATABASE_URL, AUTH_SECRET, ADMIN_DEFAULT_PASSWORD
npm run db:align
npm run dev
```

Login inicial apos seed: **`admin@oficina.local`**. O **`Iniciar-Oficina.cmd`** abre o **aplicativo desktop** (Electron — janela propria, motor embutido), **sem usar Chrome nem Edge** instalados no PC; detalhes em **`docs/IMPLEMENTADOR.md`**.

**Atalho na Area de Trabalho:** de duplo clique em **`CriarAtalho-Desktop.cmd`** (na raiz do projeto) para criar o atalho **Oficina Sistema** que abre o mesmo fluxo do `Iniciar-Oficina.cmd`.

### Estilo (Tailwind)

O projeto usa **Tailwind CSS v3** com PostCSS (sem binario nativo LightningCSS), o que evita erros comuns no Windows com `lightningcss.*.node`.

## Proximos passos (ideias)

1. Catalogo de servicos tipicos de moto (revisao, pneus, freios, embreagem).
2. Checklist de recepcao / entrega (pneu, retrovisor, avarias).
3. Historico por chassi e alertas de revisao por km/tempo.
4. Integracao pagamento (PIX) e cobranca.
5. PWA para consulta rapida de OS na oficina.

## Emissao de nota e impressao

O projeto ja possui:

- geracao de nota vinculada a OS;
- tela de impressao da nota (`/fiscal` → **Imprimir** em cada linha, ou apos gerar na OS);
- cadastro de configuracao fiscal da empresa em `/configuracoes/fiscal`.

**Imprimir na impressora fisica (Windows):**

1. Abra a tela da nota (fundo branco com borda).
2. Clique em **Imprimir na impressora…** ou use **Ctrl+P**.
3. Na caixa de dialogo do sistema, escolha sua **impressora** (recomendado papel **A4**).
4. No app desktop (Electron): menu **Arquivo → Imprimir…** tambem abre a mesma caixa.

A nota **nao fiscal** e um documento interno; **NF-e oficial** usa DANFE/PDF do provedor quando a integracao estiver ativa.

Para emissao oficial de NF-e/NFS-e em ambiente real, configure:

- dados da empresa emitente (CNPJ/IE/endereco);
- certificado digital A1 (caminho + senha);
- provedor fiscal/API;
- variaveis `FOCUS_NFE_TOKEN` e `FOCUS_NFE_BASE_URL` no `.env`.

## Financeiro

- Pagamentos vinculados a cada OS (recebido agora ou parcela a receber com vencimento).
- Painel em `/financeiro`: recebido hoje/mes, saldo por OS, parcelas pendentes e ultimos recebimentos.
- **Exportacao CSV** (BOM UTF-8, separador `;`): links na propria tela do financeiro (`/api/financeiro/export?kind=summary|receivables|pending|receipts`).
- **Relatorio para PDF**: `/financeiro/relatorio` — layout otimizado para impressao; use &quot;Salvar como PDF&quot; no navegador.

## Backup

- **JSON** (restauracao pelo sistema): `/backup`.
- **Arquivo SQLite**: copia o `.db` para `backups/` (padrao com `DATABASE_URL` em modo `file:`). Em instalacoes PostgreSQL legadas, a mesma acao pode gerar `.sql` via `pg_dump` (`PG_DUMP_PATH` no `.env` se necessario).

## Fiscal (NF-e)

- Payload enviado ao Focus inclui **NCM** por item (peca cadastrada ou `FISCAL_DEFAULT_NCM_PECA` / `FISCAL_DEFAULT_NCM_SERVICO`), **CFOP** por tipo (`FISCAL_CFOP_PECA`, `FISCAL_CFOP_SERVICO`), **ICMS/PIS/COFINS** conforme regime (`SIMPLES_NACIONAL` → CSOSN 102), **CPF/CNPJ** do destinatario, `informacoes_complementares` com OS e placa.
- Cadastro de **NCM** por peca no modulo de pecas (8 digitos).

Apos atualizar o schema (ex.: campo NCM), rode `npm run db:migrate` e `npm run db:generate`.

## Dashboard operacional

- Rota `/dashboard` (todos os usuarios logados): cards do dia, **grafico de barras** por status, fila em execucao, aprovacoes pendentes, prazos nos proximos 7 dias, pecas abaixo do estoque minimo, suas OS atribuidas e ultimas OS abertas.
- Apos login (e apos alterar senha obrigatoria), o sistema redireciona para a **tela de inicio** (`/`, hub ERP) — `POST_AUTH_REDIRECT` em `src/lib/routes.ts`.
"# ERP-Oficina" 
