"use server";

import { FiscalEnvironment, UserRole } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getInt(formData: FormData, key: string, fallback = 0) {
  const value = Number(getString(formData, key));
  return Number.isFinite(value) ? Math.trunc(value) : fallback;
}

export async function saveFiscalSettings(formData: FormData) {
  await requireRole([UserRole.ADMIN, UserRole.GERENTE]);

  const legalName = getString(formData, "legalName");
  const cnpj = getString(formData, "cnpj");
  const addressStreet = getString(formData, "addressStreet");
  const addressNumber = getString(formData, "addressNumber");
  const addressDistrict = getString(formData, "addressDistrict");
  const addressCity = getString(formData, "addressCity");
  const addressState = getString(formData, "addressState");
  const addressZipCode = getString(formData, "addressZipCode");
  const fiscalEnvironment = getString(formData, "fiscalEnvironment");

  if (
    !legalName ||
    !cnpj ||
    !addressStreet ||
    !addressNumber ||
    !addressDistrict ||
    !addressCity ||
    !addressState ||
    !addressZipCode
  ) {
    throw new Error("Preencha os campos obrigatorios da empresa emitente.");
  }

  if (
    !Object.values(FiscalEnvironment).includes(
      fiscalEnvironment as FiscalEnvironment,
    )
  ) {
    throw new Error("Ambiente fiscal invalido.");
  }

  const existing = await prisma.companyProfile.findFirst();

  const payload = {
    legalName,
    tradeName: getString(formData, "tradeName") || null,
    cnpj,
    ie: getString(formData, "ie") || null,
    im: getString(formData, "im") || null,
    phone: getString(formData, "phone") || null,
    email: getString(formData, "email") || null,
    addressStreet,
    addressNumber,
    addressDistrict,
    addressCity,
    addressState,
    addressZipCode,
    taxRegime: getString(formData, "taxRegime") || "SIMPLES_NACIONAL",
    fiscalEnvironment: fiscalEnvironment as FiscalEnvironment,
    nfeSeries: getInt(formData, "nfeSeries", 1),
    nfeLastNumber: getInt(formData, "nfeLastNumber", 0),
    certificatePath: getString(formData, "certificatePath") || null,
    certificatePassword: getString(formData, "certificatePassword") || null,
    providerName: getString(formData, "providerName") || null,
  };

  if (existing) {
    await prisma.companyProfile.update({
      where: { id: existing.id },
      data: payload,
    });
  } else {
    await prisma.companyProfile.create({ data: payload });
  }

  revalidatePath("/configuracoes/fiscal");
}
