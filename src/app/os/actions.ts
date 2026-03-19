"use server";

import { InvoiceStatus, InvoiceType, OsStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { emitOfficialInvoice } from "@/lib/fiscal-provider";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getNumber(formData: FormData, key: string) {
  const value = getString(formData, key).replace(",", ".");
  const parsed = Number(value || "0");
  return Number.isFinite(parsed) ? parsed : 0;
}

async function recalculateOrderTotals(serviceOrderId: string) {
  const items = await prisma.serviceOrderItem.findMany({
    where: { serviceOrderId },
    select: { itemType: true, totalPrice: true },
  });

  let subtotalServices = 0;
  let subtotalParts = 0;

  for (const item of items) {
    const total = Number(item.totalPrice);
    if (item.itemType === "SERVICO") subtotalServices += total;
    if (item.itemType === "PECA") subtotalParts += total;
  }

  await prisma.serviceOrder.update({
    where: { id: serviceOrderId },
    data: {
      subtotalServices,
      subtotalParts,
      totalValue: subtotalServices + subtotalParts,
    },
  });
}

export async function createServiceOrder(formData: FormData) {
  const customerId = getString(formData, "customerId");
  const vehicleId = getString(formData, "vehicleId");
  const complaint = getString(formData, "complaint");
  const mileageIn = Math.trunc(getNumber(formData, "mileageIn"));

  if (!customerId || !vehicleId) {
    throw new Error("Cliente e veiculo sao obrigatorios.");
  }

  const order = await prisma.serviceOrder.create({
    data: {
      customerId,
      vehicleId,
      complaint: complaint || null,
      mileageIn: mileageIn > 0 ? mileageIn : null,
      status: OsStatus.ABERTA,
    },
  });

  revalidatePath("/os");
  redirect(`/os/${order.id}`);
}

export async function addServiceItem(formData: FormData) {
  const serviceOrderId = getString(formData, "serviceOrderId");
  const description = getString(formData, "description");
  const quantity = getNumber(formData, "quantity");
  const unitPrice = getNumber(formData, "unitPrice");

  if (!serviceOrderId || !description || quantity <= 0 || unitPrice < 0) {
    throw new Error("Dados de servico invalidos.");
  }

  await prisma.serviceOrderItem.create({
    data: {
      serviceOrderId,
      itemType: "SERVICO",
      description,
      quantity,
      unitPrice,
      totalPrice: quantity * unitPrice,
    },
  });

  await recalculateOrderTotals(serviceOrderId);

  revalidatePath(`/os/${serviceOrderId}`);
  revalidatePath("/os");
}

export async function addPartItem(formData: FormData) {
  const serviceOrderId = getString(formData, "serviceOrderId");
  const partId = getString(formData, "partId");
  const quantityInt = Math.trunc(getNumber(formData, "quantity"));

  if (!serviceOrderId || !partId || quantityInt <= 0) {
    throw new Error("Dados de peca invalidos.");
  }

  await prisma.$transaction(async (tx) => {
    const part = await tx.part.findUnique({ where: { id: partId } });
    if (!part) {
      throw new Error("Peca nao encontrada.");
    }
    if (part.stockQuantity < quantityInt) {
      throw new Error("Estoque insuficiente para incluir a peca na OS.");
    }

    await tx.serviceOrderItem.create({
      data: {
        serviceOrderId,
        itemType: "PECA",
        partId: part.id,
        description: part.name,
        quantity: quantityInt,
        unitPrice: Number(part.salePrice),
        totalPrice: Number(part.salePrice) * quantityInt,
      },
    });

    await tx.stockMovement.create({
      data: {
        partId: part.id,
        movementType: "SAIDA",
        quantity: quantityInt,
        note: `Consumo na OS ${serviceOrderId}`,
        referenceTable: "ServiceOrder",
        referenceId: serviceOrderId,
      },
    });

    await tx.part.update({
      where: { id: part.id },
      data: {
        stockQuantity: part.stockQuantity - quantityInt,
      },
    });
  });

  await recalculateOrderTotals(serviceOrderId);

  revalidatePath(`/os/${serviceOrderId}`);
  revalidatePath("/os");
  revalidatePath("/pecas");
  revalidatePath("/estoque");
}

export async function updateServiceOrderStatus(formData: FormData) {
  const serviceOrderId = getString(formData, "serviceOrderId");
  const status = getString(formData, "status");

  if (!serviceOrderId || !Object.values(OsStatus).includes(status as OsStatus)) {
    throw new Error("Status invalido.");
  }

  await prisma.serviceOrder.update({
    where: { id: serviceOrderId },
    data: {
      status: status as OsStatus,
      finishedAt: status === "FINALIZADA" ? new Date() : null,
    },
  });

  revalidatePath(`/os/${serviceOrderId}`);
  revalidatePath("/os");
}

export async function issueInvoiceFromServiceOrder(formData: FormData) {
  const serviceOrderId = getString(formData, "serviceOrderId");
  const invoiceType = getString(formData, "invoiceType");

  if (
    !serviceOrderId ||
    !Object.values(InvoiceType).includes(invoiceType as InvoiceType)
  ) {
    throw new Error("Dados da nota invalidos.");
  }

  const providerResult = await emitOfficialInvoice({
    serviceOrderId,
    invoiceType: invoiceType as InvoiceType,
  });

  const invoice = await prisma.fiscalInvoice.create({
    data: {
      serviceOrderId,
      invoiceType: invoiceType as InvoiceType,
      status: InvoiceStatus.EMITIDA,
      issuedAt: new Date(),
      accessKey: providerResult.accessKey,
      protocol: providerResult.protocol,
    },
  });

  revalidatePath(`/os/${serviceOrderId}`);
  revalidatePath("/fiscal");
  redirect(`/fiscal/${invoice.id}/imprimir`);
}
