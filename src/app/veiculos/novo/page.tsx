import Link from "next/link";
import { createVehicle } from "../actions";
import { prisma } from "@/lib/prisma";
import { VehicleForm } from "../VehicleForm";

export default async function NewVehiclePage() {
  const customers = await prisma.customer.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-6 pt-6">
        <Link
          href="/veiculos"
          className="text-sm text-slate-300 underline underline-offset-4"
        >
          Voltar para veiculos
        </Link>
      </div>
      <VehicleForm
        title="Novo veiculo"
        submitLabel="Salvar veiculo"
        action={createVehicle}
        customers={customers}
      />
    </>
  );
}
