import Link from "next/link";
import { deletePart } from "./actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function money(value: unknown) {
  const number = Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
}

export default async function PartsPage() {
  const parts = await prisma.part.findMany({
    include: { stockMovements: { take: 1, orderBy: { createdAt: "desc" } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Pecas</h1>
            <p className="text-sm text-slate-400">
              Cadastro de pecas com saldo de estoque e alerta de minimo.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/estoque"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Movimentar estoque
            </Link>
            <Link
              href="/pecas/nova"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
            >
              Nova peca
            </Link>
          </div>
        </header>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Custo</th>
                <th className="px-4 py-3">Venda</th>
                <th className="px-4 py-3">Estoque</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {parts.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={7}>
                    Nenhuma peca cadastrada.
                  </td>
                </tr>
              ) : (
                parts.map((part) => {
                  const belowMinimum = part.stockQuantity <= part.minimumStock;
                  return (
                    <tr
                      key={part.id}
                      className="border-t border-slate-800 hover:bg-slate-900/40"
                    >
                      <td className="px-4 py-3 font-medium">{part.sku}</td>
                      <td className="px-4 py-3">{part.name}</td>
                      <td className="px-4 py-3">{money(part.costPrice)}</td>
                      <td className="px-4 py-3">{money(part.salePrice)}</td>
                      <td className="px-4 py-3">{part.stockQuantity}</td>
                      <td className="px-4 py-3">
                        {!part.active ? (
                          <span className="rounded bg-slate-700 px-2 py-1 text-xs">
                            Inativa
                          </span>
                        ) : belowMinimum ? (
                          <span className="rounded bg-amber-900/70 px-2 py-1 text-xs text-amber-200">
                            Estoque baixo
                          </span>
                        ) : (
                          <span className="rounded bg-emerald-900/70 px-2 py-1 text-xs text-emerald-200">
                            OK
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/pecas/${part.id}/editar`}
                            className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
                          >
                            Editar
                          </Link>
                          <form action={deletePart}>
                            <input type="hidden" name="id" value={part.id} />
                            <button
                              type="submit"
                              className="rounded-md border border-red-500 px-3 py-1.5 text-xs text-red-300 hover:bg-red-900/30"
                            >
                              Excluir
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
