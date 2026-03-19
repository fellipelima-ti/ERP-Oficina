"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getOptionalInt(formData: FormData, key: string) {
  const value = getString(formData, key);
  if (!value) {
    return null;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
}

export async function createVehicle(formData: FormData) {
  const customerId = getString(formData, "customerId");
  const plate = getString(formData, "plate").toUpperCase();
  const brand = getString(formData, "brand");
  const model = getString(formData, "model");

  if (!customerId || !plate || !brand || !model) {
    throw new Error("Cliente, placa, marca e modelo sao obrigatorios.");
  }

  await prisma.vehicle.create({
    data: {
      customerId,
      plate,
      brand,
      model,
      year: getOptionalInt(formData, "year"),
      color: getString(formData, "color") || null,
      fuelType: getString(formData, "fuelType") || null,
      transmission: getString(formData, "transmission") || null,
      mileage: getOptionalInt(formData, "mileage"),
      chassis: getString(formData, "chassis") || null,
      renavam: getString(formData, "renavam") || null,
    },
  });

  revalidatePath("/veiculos");
  redirect("/veiculos");
}

export async function updateVehicle(id: string, formData: FormData) {
  const customerId = getString(formData, "customerId");
  const plate = getString(formData, "plate").toUpperCase();
  const brand = getString(formData, "brand");
  const model = getString(formData, "model");

  if (!customerId || !plate || !brand || !model) {
    throw new Error("Cliente, placa, marca e modelo sao obrigatorios.");
  }

  await prisma.vehicle.update({
    where: { id },
    data: {
      customerId,
      plate,
      brand,
      model,
      year: getOptionalInt(formData, "year"),
      color: getString(formData, "color") || null,
      fuelType: getString(formData, "fuelType") || null,
      transmission: getString(formData, "transmission") || null,
      mileage: getOptionalInt(formData, "mileage"),
      chassis: getString(formData, "chassis") || null,
      renavam: getString(formData, "renavam") || null,
    },
  });

  revalidatePath("/veiculos");
  revalidatePath(`/veiculos/${id}/editar`);
  redirect("/veiculos");
}

export async function deleteVehicle(formData: FormData) {
  const id = getString(formData, "id");
  if (!id) {
    throw new Error("Veiculo invalido.");
  }

  await prisma.vehicle.delete({
    where: { id },
  });

  revalidatePath("/veiculos");
}
