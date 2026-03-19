import Link from "next/link";
import { deleteCustomer } from "./actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    include: { vehicles: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Clientes</h1>
            <p className="text-sm text-slate-400">
              Cadastro de clientes e acesso rapido aos veiculos.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/veiculos"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Ver veiculos
            </Link>
            <Link
              href="/clientes/novo"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
            >
              Novo cliente
            </Link>
          </div>
        </header>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Telefone</th>
                <th className="px-4 py-3">Documento</th>
                <th className="px-4 py-3">Veiculos</th>
                <th className="px-4 py-3 text-right">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={5}>
                    Nenhum cliente cadastrado.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-t border-slate-800 hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-3">{customer.name}</td>
                    <td className="px-4 py-3">{customer.phone ?? "-"}</td>
                    <td className="px-4 py-3">{customer.document ?? "-"}</td>
                    <td className="px-4 py-3">{customer.vehicles.length}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/clientes/${customer.id}/editar`}
                          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
                        >
                          Editar
                        </Link>
                        <form action={deleteCustomer}>
                          <input type="hidden" name="id" value={customer.id} />
                          <button
                            type="submit"
                            disabled={customer.vehicles.length > 0}
                            className="rounded-md border border-red-500 px-3 py-1.5 text-xs text-red-300 hover:bg-red-900/30 disabled:cursor-not-allowed disabled:border-slate-700 disabled:text-slate-500"
                            title={
                              customer.vehicles.length > 0
                                ? "Remova os veiculos antes de excluir o cliente"
                                : "Excluir cliente"
                            }
                          >
                            Excluir
                          </button>
                        </form>
                      </div>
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
