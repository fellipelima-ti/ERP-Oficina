import Link from "next/link";
import { notFound } from "next/navigation";
import { OsStatus } from "@prisma/client";
import {
  addPartItem,
  addServiceItem,
  issueInvoiceFromServiceOrder,
  updateServiceOrderStatus,
} from "../actions";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ id: string }>;
};

function money(value: unknown) {
  const number = Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
}

export default async function ServiceOrderDetailPage({ params }: Props) {
  const { id } = await params;

  const [order, parts] = await Promise.all([
    prisma.serviceOrder.findUnique({
      where: { id },
      include: {
        customer: true,
        vehicle: true,
        items: { include: { part: true }, orderBy: { createdAt: "desc" } },
        invoices: { orderBy: { createdAt: "desc" }, take: 5 },
      },
    }),
    prisma.part.findMany({
      where: { active: true },
      select: { id: true, sku: true, name: true, stockQuantity: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!order) notFound();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/os" className="text-sm text-slate-300 underline underline-offset-4">
            Voltar para OS
          </Link>
          <div className="text-sm text-slate-400">OS #{order.number}</div>
        </div>

        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h1 className="text-2xl font-semibold">Detalhes da Ordem de Servico</h1>
          <p className="mt-2 text-sm text-slate-300">
            Cliente: {order.customer.name} | Veiculo: {order.vehicle.plate} - {order.vehicle.brand}{" "}
            {order.vehicle.model}
          </p>
          <p className="mt-1 text-sm text-slate-400">Reclamacao: {order.complaint ?? "-"}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
              <div className="text-xs text-slate-400">Status</div>
              <div className="mt-1 font-medium">{order.status}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
              <div className="text-xs text-slate-400">Servicos</div>
              <div className="mt-1 font-medium">{money(order.subtotalServices)}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
              <div className="text-xs text-slate-400">Pecas</div>
              <div className="mt-1 font-medium">{money(order.subtotalParts)}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
              <div className="text-xs text-slate-400">Total</div>
              <div className="mt-1 font-semibold">{money(order.totalValue)}</div>
            </div>
          </div>
        </section>

        <section className="mb-6 grid gap-6 lg:grid-cols-2">
          <form
            action={addServiceItem}
            className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <input type="hidden" name="serviceOrderId" value={order.id} />
            <h2 className="text-lg font-semibold">Adicionar servico</h2>
            <input
              name="description"
              required
              placeholder="Descricao do servico"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
            <div className="grid gap-3 md:grid-cols-2">
              <input
                name="quantity"
                type="number"
                min={1}
                step="0.01"
                required
                placeholder="Quantidade"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
              <input
                name="unitPrice"
                required
                placeholder="Valor unitario"
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500">
              Incluir servico
            </button>
          </form>

          <form
            action={addPartItem}
            className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <input type="hidden" name="serviceOrderId" value={order.id} />
            <h2 className="text-lg font-semibold">Adicionar peca (baixa estoque)</h2>
            <select
              name="partId"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">Selecione a peca</option>
              {parts.map((part) => (
                <option key={part.id} value={part.id}>
                  {part.sku} - {part.name} (Saldo: {part.stockQuantity})
                </option>
              ))}
            </select>
            <input
              name="quantity"
              type="number"
              min={1}
              required
              placeholder="Quantidade"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500">
              Incluir peca
            </button>
          </form>
        </section>

        <section className="mb-6 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="mb-3 text-lg font-semibold">Itens da OS</h2>
          <div className="overflow-hidden rounded-lg border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900">
                <tr>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Descricao</th>
                  <th className="px-4 py-3">Qtd</th>
                  <th className="px-4 py-3">Unit.</th>
                  <th className="px-4 py-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.length === 0 ? (
                  <tr>
                    <td className="px-4 py-4 text-slate-400" colSpan={5}>
                      Nenhum item incluido.
                    </td>
                  </tr>
                ) : (
                  order.items.map((item) => (
                    <tr key={item.id} className="border-t border-slate-800">
                      <td className="px-4 py-3">{item.itemType}</td>
                      <td className="px-4 py-3">{item.description}</td>
                      <td className="px-4 py-3">{Number(item.quantity)}</td>
                      <td className="px-4 py-3">{money(item.unitPrice)}</td>
                      <td className="px-4 py-3">{money(item.totalPrice)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <form
            action={updateServiceOrderStatus}
            className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <input type="hidden" name="serviceOrderId" value={order.id} />
            <h2 className="text-lg font-semibold">Atualizar status da OS</h2>
            <select
              name="status"
              defaultValue={order.status}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              {Object.values(OsStatus).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500">
              Salvar status
            </button>
          </form>

          <form
            action={issueInvoiceFromServiceOrder}
            className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <input type="hidden" name="serviceOrderId" value={order.id} />
            <h2 className="text-lg font-semibold">Emitir nota</h2>
            <p className="text-xs text-amber-300">
              Nota emitida aqui e pronta para impressao. Para NF-e oficial (SEFAZ), falta integrar
              certificado digital e provedor fiscal.
            </p>
            <select
              name="invoiceType"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="NAO_FISCAL">Nao fiscal (impressao interna)</option>
              <option value="NFE">NF-e (integracao futura)</option>
              <option value="NFSE">NFS-e (integracao futura)</option>
            </select>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500">
              Gerar nota e imprimir
            </button>
            <div className="text-xs text-slate-400">
              Ultimas notas:{" "}
              {order.invoices.length === 0
                ? "nenhuma"
                : order.invoices.map((invoice) => `#${invoice.number}`).join(", ")}
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
