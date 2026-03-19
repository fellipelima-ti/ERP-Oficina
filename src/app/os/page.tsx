import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function money(value: unknown) {
  const number = Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
}

export default async function ServiceOrdersPage() {
  const orders = await prisma.serviceOrder.findMany({
    include: {
      customer: { select: { name: true } },
      vehicle: { select: { plate: true, brand: true, model: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Ordens de Servico</h1>
            <p className="text-sm text-slate-400">
              Abertura, acompanhamento e fechamento da OS.
            </p>
          </div>
          <Link
            href="/os/nova"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
          >
            Nova OS
          </Link>
        </header>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">Numero</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Veiculo</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3 text-right">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={6}>
                    Nenhuma OS aberta.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-slate-800 hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-3 font-medium">#{order.number}</td>
                    <td className="px-4 py-3">{order.customer.name}</td>
                    <td className="px-4 py-3">
                      {order.vehicle.plate} - {order.vehicle.brand} {order.vehicle.model}
                    </td>
                    <td className="px-4 py-3">{order.status}</td>
                    <td className="px-4 py-3">{money(order.totalValue)}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/os/${order.id}`}
                        className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
                      >
                        Abrir
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
