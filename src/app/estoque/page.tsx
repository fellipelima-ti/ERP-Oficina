import { MovementType } from "@prisma/client";
import Link from "next/link";
import { createStockMovement } from "./actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function movementLabel(type: MovementType) {
  if (type === "ENTRADA") return "Entrada";
  if (type === "SAIDA") return "Saida";
  if (type === "AJUSTE") return "Ajuste";
  if (type === "RESERVA") return "Reserva";
  return "Canc. reserva";
}

export default async function StockPage() {
  const [parts, movements] = await Promise.all([
    prisma.part.findMany({
      where: { active: true },
      select: { id: true, sku: true, name: true, stockQuantity: true },
      orderBy: { name: "asc" },
    }),
    prisma.stockMovement.findMany({
      include: { part: { select: { sku: true, name: true } } },
      orderBy: { createdAt: "desc" },
      take: 25,
    }),
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Movimentacao de estoque</h1>
            <p className="text-sm text-slate-400">
              Entradas, saidas e ajustes com atualizacao automatica de saldo.
            </p>
          </div>
          <Link
            href="/pecas"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Voltar para pecas
          </Link>
        </header>

        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="mb-4 text-lg font-semibold">Nova movimentacao</h2>
          <form action={createStockMovement} className="grid gap-4 md:grid-cols-5">
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm text-slate-300">Peca</span>
              <select
                name="partId"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="">Selecione uma peca</option>
                {parts.map((part) => (
                  <option key={part.id} value={part.id}>
                    {part.sku} - {part.name} (Saldo: {part.stockQuantity})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Tipo</span>
              <select
                name="movementType"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="ENTRADA">Entrada</option>
                <option value="SAIDA">Saida</option>
                <option value="AJUSTE">Ajuste (+)</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Quantidade</span>
              <input
                type="number"
                min={1}
                name="quantity"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Custo unitario
              </span>
              <input
                name="unitCost"
                placeholder="Opcional"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>

            <label className="block md:col-span-4">
              <span className="mb-1 block text-sm text-slate-300">Observacao</span>
              <input
                name="note"
                placeholder="Ex: compra fornecedor X, ajuste de inventario..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>

            <div className="md:col-span-1 md:flex md:items-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
              >
                Registrar
              </button>
            </div>
          </form>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Peca</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Quantidade</th>
                <th className="px-4 py-3">Observacao</th>
              </tr>
            </thead>
            <tbody>
              {movements.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={5}>
                    Nenhuma movimentacao registrada.
                  </td>
                </tr>
              ) : (
                movements.map((movement) => (
                  <tr
                    key={movement.id}
                    className="border-t border-slate-800 hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-3">
                      {new Intl.DateTimeFormat("pt-BR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      }).format(movement.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      {movement.part.sku} - {movement.part.name}
                    </td>
                    <td className="px-4 py-3">
                      {movementLabel(movement.movementType)}
                    </td>
                    <td className="px-4 py-3">{movement.quantity}</td>
                    <td className="px-4 py-3">{movement.note ?? "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
