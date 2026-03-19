"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getDecimal(formData: FormData, key: string) {
  const value = getString(formData, key).replace(",", ".");
  const parsed = Number(value || "0");
  return Number.isFinite(parsed) ? parsed : 0;
}

function getInt(formData: FormData, key: string) {
  const value = getString(formData, key);
  const parsed = Number(value || "0");
  return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
}

export async function createPart(formData: FormData) {
  const sku = getString(formData, "sku").toUpperCase();
  const name = getString(formData, "name");

  if (!sku || !name) {
    throw new Error("SKU e nome da peca sao obrigatorios.");
  }

  await prisma.part.create({
    data: {
      sku,
      name,
      description: getString(formData, "description") || null,
      unit: getString(formData, "unit") || "UN",
      category: getString(formData, "category") || null,
      costPrice: getDecimal(formData, "costPrice"),
      salePrice: getDecimal(formData, "salePrice"),
      stockQuantity: getInt(formData, "stockQuantity"),
      minimumStock: getInt(formData, "minimumStock"),
    },
  });

  revalidatePath("/pecas");
  redirect("/pecas");
}

export async function updatePart(id: string, formData: FormData) {
  const sku = getString(formData, "sku").toUpperCase();
  const name = getString(formData, "name");

  if (!sku || !name) {
    throw new Error("SKU e nome da peca sao obrigatorios.");
  }

  await prisma.part.update({
    where: { id },
    data: {
      sku,
      name,
      description: getString(formData, "description") || null,
      unit: getString(formData, "unit") || "UN",
      category: getString(formData, "category") || null,
      costPrice: getDecimal(formData, "costPrice"),
      salePrice: getDecimal(formData, "salePrice"),
      minimumStock: getInt(formData, "minimumStock"),
      active: formData.get("active") === "on",
    },
  });

  revalidatePath("/pecas");
  revalidatePath(`/pecas/${id}/editar`);
  redirect("/pecas");
}

export async function deletePart(formData: FormData) {
  const id = getString(formData, "id");
  if (!id) {
    throw new Error("Peca invalida.");
  }

  await prisma.part.delete({
    where: { id },
  });

  revalidatePath("/pecas");
}
