import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function FiscalPage() {
  const invoices = await prisma.fiscalInvoice.findMany({
    include: {
      serviceOrder: {
        select: {
          number: true,
          customer: { select: { name: true } },
          vehicle: { select: { plate: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Notas</h1>
            <p className="text-sm text-slate-400">
              Consulta e impressao das notas geradas pelas OS.
            </p>
          </div>
          <Link
            href="/os"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Ir para OS
          </Link>
        </header>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">Nota</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">OS</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3 text-right">Acao</th>
              </tr>
            </thead>
            <tbody>
              {invoices.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={6}>
                    Nenhuma nota gerada.
                  </td>
                </tr>
              ) : (
                invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-t border-slate-800">
                    <td className="px-4 py-3 font-medium">#{invoice.number}</td>
                    <td className="px-4 py-3">{invoice.invoiceType}</td>
                    <td className="px-4 py-3">{invoice.status}</td>
                    <td className="px-4 py-3">#{invoice.serviceOrder.number}</td>
                    <td className="px-4 py-3">{invoice.serviceOrder.customer.name}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/fiscal/${invoice.id}/imprimir`}
                        className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
                      >
                        Imprimir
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
