import Link from "next/link";
import { createServiceOrder } from "../actions";
import { prisma } from "@/lib/prisma";

export default async function NewServiceOrderPage() {
  const customers = await prisma.customer.findMany({
    include: { vehicles: { select: { id: true, plate: true, brand: true, model: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <div className="mb-4">
          <Link href="/os" className="text-sm text-slate-300 underline underline-offset-4">
            Voltar para OS
          </Link>
        </div>
        <h1 className="mb-6 text-2xl font-semibold">Nova Ordem de Servico</h1>

        <form
          action={createServiceOrder}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Cliente</span>
            <select
              name="customerId"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">Selecione um cliente</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Veiculo</span>
            <select
              name="vehicleId"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">Selecione um veiculo</option>
              {customers.flatMap((customer) =>
                customer.vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {customer.name} - {vehicle.plate} ({vehicle.brand} {vehicle.model})
                  </option>
                ))
              )}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">KM de entrada</span>
            <input
              type="number"
              name="mileageIn"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Reclamacao do cliente</span>
            <textarea
              name="complaint"
              rows={4}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
          >
            Abrir OS
          </button>
        </form>
      </main>
    </div>
  );
}
