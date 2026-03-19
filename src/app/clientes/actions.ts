"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createCustomer(formData: FormData) {
  const name = getString(formData, "name");

  if (!name) {
    throw new Error("Nome do cliente e obrigatorio.");
  }

  await prisma.customer.create({
    data: {
      name,
      document: getString(formData, "document") || null,
      phone: getString(formData, "phone") || null,
      email: getString(formData, "email") || null,
      address: getString(formData, "address") || null,
      notes: getString(formData, "notes") || null,
    },
  });

  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function updateCustomer(id: string, formData: FormData) {
  const name = getString(formData, "name");

  if (!name) {
    throw new Error("Nome do cliente e obrigatorio.");
  }

  await prisma.customer.update({
    where: { id },
    data: {
      name,
      document: getString(formData, "document") || null,
      phone: getString(formData, "phone") || null,
      email: getString(formData, "email") || null,
      address: getString(formData, "address") || null,
      notes: getString(formData, "notes") || null,
    },
  });

  revalidatePath("/clientes");
  revalidatePath(`/clientes/${id}/editar`);
  redirect("/clientes");
}

export async function deleteCustomer(formData: FormData) {
  const id = getString(formData, "id");
  if (!id) {
    throw new Error("Cliente invalido.");
  }

  await prisma.customer.delete({
    where: { id },
  });

  revalidatePath("/clientes");
}
