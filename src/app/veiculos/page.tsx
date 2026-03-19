import Link from "next/link";
import { deleteVehicle } from "./actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function VehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({
    include: { customer: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Veiculos</h1>
            <p className="text-sm text-slate-400">
              Cadastro de veiculos vinculados aos clientes.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/clientes"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
            >
              Ver clientes
            </Link>
            <Link
              href="/veiculos/novo"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
            >
              Novo veiculo
            </Link>
          </div>
        </header>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900">
              <tr>
                <th className="px-4 py-3">Placa</th>
                <th className="px-4 py-3">Marca/Modelo</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">KM</th>
                <th className="px-4 py-3 text-right">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.length === 0 ? (
                <tr>
                  <td className="px-4 py-5 text-slate-400" colSpan={5}>
                    Nenhum veiculo cadastrado.
                  </td>
                </tr>
              ) : (
                vehicles.map((vehicle) => (
                  <tr
                    key={vehicle.id}
                    className="border-t border-slate-800 hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-3 font-medium">{vehicle.plate}</td>
                    <td className="px-4 py-3">
                      {vehicle.brand} {vehicle.model}
                    </td>
                    <td className="px-4 py-3">{vehicle.customer.name}</td>
                    <td className="px-4 py-3">{vehicle.mileage ?? "-"}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/veiculos/${vehicle.id}/editar`}
                          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
                        >
                          Editar
                        </Link>
                        <form action={deleteVehicle}>
                          <input type="hidden" name="id" value={vehicle.id} />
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
