import { InvoiceType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type EmitInvoiceInput = {
  serviceOrderId: string;
  invoiceType: InvoiceType;
};

export async function emitOfficialInvoice(input: EmitInvoiceInput) {
  const company = await prisma.companyProfile.findFirst();
  if (!company) {
    throw new Error("Configure os dados fiscais da empresa antes de emitir NF.");
  }

  if (input.invoiceType === "NAO_FISCAL") {
    return {
      status: "ok",
      message: "Nota nao fiscal gerada localmente.",
      accessKey: null,
      protocol: null,
    };
  }

  // Stub de integracao: aqui entra a API real do provedor fiscal.
  // Nesta etapa validamos pre-requisitos e retornamos resposta simulada.
  if (!company.certificatePath || !company.certificatePassword) {
    throw new Error("Certificado digital nao configurado.");
  }

  if (!company.providerName) {
    throw new Error("Provedor fiscal nao configurado.");
  }

  const simulatedAccessKey = `SIMULADA${Date.now()}`;
  const simulatedProtocol = `PROTOCOLO-${Date.now()}`;

  return {
    status: "ok",
    message: `NF preparada para envio via ${company.providerName}.`,
    accessKey: simulatedAccessKey,
    protocol: simulatedProtocol,
  };
}
