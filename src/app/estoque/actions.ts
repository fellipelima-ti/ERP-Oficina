"use server";

import { MovementType } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getInt(formData: FormData, key: string) {
  const value = getString(formData, key);
  const parsed = Number(value || "0");
  return Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
}

function getDecimal(formData: FormData, key: string) {
  const value = getString(formData, key).replace(",", ".");
  const parsed = Number(value || "0");
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function createStockMovement(formData: FormData) {
  const partId = getString(formData, "partId");
  const movementType = getString(formData, "movementType");
  const quantity = getInt(formData, "quantity");
  const note = getString(formData, "note");
  const unitCost = getDecimal(formData, "unitCost");

  if (!partId || quantity <= 0) {
    throw new Error("Peca e quantidade valida sao obrigatorias.");
  }

  if (!Object.values(MovementType).includes(movementType as MovementType)) {
    throw new Error("Tipo de movimentacao invalido.");
  }

  await prisma.$transaction(async (tx) => {
    const part = await tx.part.findUnique({ where: { id: partId } });
    if (!part) {
      throw new Error("Peca nao encontrada.");
    }

    const type = movementType as MovementType;
    const isOut = type === "SAIDA";
    const delta = isOut ? -quantity : quantity;
    const newStock = part.stockQuantity + delta;

    if (newStock < 0) {
      throw new Error("Estoque insuficiente para esta saida.");
    }

    await tx.stockMovement.create({
      data: {
        partId,
        movementType: type,
        quantity,
        note: note || null,
        unitCost: unitCost > 0 ? unitCost : null,
      },
    });

    await tx.part.update({
      where: { id: partId },
      data: {
        stockQuantity: newStock,
        ...(type === "ENTRADA" && unitCost > 0 ? { costPrice: unitCost } : {}),
      },
    });
  });

  revalidatePath("/estoque");
  revalidatePath("/pecas");
}
