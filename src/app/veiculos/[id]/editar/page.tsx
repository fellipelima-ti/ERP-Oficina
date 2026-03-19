import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateVehicle } from "@/app/veiculos/actions";
import { VehicleForm } from "@/app/veiculos/VehicleForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditVehiclePage({ params }: Props) {
  const { id } = await params;

  const [vehicle, customers] = await Promise.all([
    prisma.vehicle.findUnique({ where: { id } }),
    prisma.customer.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!vehicle) {
    notFound();
  }

  const updateAction = updateVehicle.bind(null, id);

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
        title={`Editar veiculo: ${vehicle.plate}`}
        submitLabel="Atualizar veiculo"
        action={updateAction}
        customers={customers}
        values={{
          customerId: vehicle.customerId,
          plate: vehicle.plate,
          brand: vehicle.brand,
          model: vehicle.model,
          year: vehicle.year?.toString() ?? "",
          color: vehicle.color ?? "",
          fuelType: vehicle.fuelType ?? "",
          transmission: vehicle.transmission ?? "",
          mileage: vehicle.mileage?.toString() ?? "",
          chassis: vehicle.chassis ?? "",
          renavam: vehicle.renavam ?? "",
        }}
      />
    </>
  );
}
