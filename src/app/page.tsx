import Link from "next/link";

export default function Home() {
  const modules = [
    "Cadastros: clientes, veiculos, fornecedores, servicos e pecas",
    "Ordem de servico completa com aprovacao do cliente",
    "Estoque com movimentacoes de entrada, saida, ajuste e reserva",
    "Compras e recebimento de pecas com custo atualizado",
    "Financeiro: contas a pagar/receber e pagamentos da OS",
    "Relatorios operacionais e gerenciais",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-14">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Sistema de Oficina Mecanica
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Base inicial criada com Next.js + Prisma para evoluir um ERP completo
            de oficina mecanica. O modelo de dados principal ja esta pronto para
            clientes, veiculos, pecas, estoque e ordem de servico.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
          <h2 className="text-xl font-semibold">Modulos planejados</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {modules.map((module) => (
              <li
                key={module}
                className="rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm text-slate-200"
              >
                {module}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
          <h2 className="text-xl font-semibold">Proximo passo tecnico</h2>
          <p className="mt-3 text-slate-300">
            Configurar o banco PostgreSQL, aplicar a migracao inicial do Prisma e
            iniciar a implementacao do modulo de cadastro de clientes e veiculos.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/clientes"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
            >
              Abrir modulo de clientes
            </Link>
            <Link
              href="/veiculos"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Abrir modulo de veiculos
            </Link>
            <Link
              href="/pecas"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Abrir modulo de pecas
            </Link>
            <Link
              href="/estoque"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Abrir movimentacao de estoque
            </Link>
            <Link
              href="/os"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Abrir ordens de servico
            </Link>
            <Link
              href="/fiscal"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Abrir modulo fiscal
            </Link>
            <Link
              href="/configuracoes/fiscal"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Configuracao fiscal da empresa
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
