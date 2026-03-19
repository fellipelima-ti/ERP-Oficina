import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PrintActions } from "./PrintActions";

type Props = {
  params: Promise<{ id: string }>;
};

function money(value: unknown) {
  const number = Number(value ?? 0);
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
}

export default async function PrintInvoicePage({ params }: Props) {
  const { id } = await params;

  const invoice = await prisma.fiscalInvoice.findUnique({
    where: { id },
    include: {
      serviceOrder: {
        include: {
          customer: true,
          vehicle: true,
          items: true,
        },
      },
    },
  });

  if (!invoice) notFound();

  return (
    <div className="min-h-screen bg-white p-6 text-black print:p-0">
      <main className="mx-auto max-w-3xl border border-black p-6">
        <header className="mb-4 border-b border-black pb-3">
          <h1 className="text-2xl font-bold">NOTA DE SERVICO / PRODUTO</h1>
          <p className="text-sm">Numero: {invoice.number}</p>
          <p className="text-sm">Tipo: {invoice.invoiceType}</p>
          <p className="text-sm">Status: {invoice.status}</p>
          <p className="text-sm">
            Emissao:{" "}
            {new Intl.DateTimeFormat("pt-BR", {
              dateStyle: "short",
              timeStyle: "short",
            }).format(invoice.issuedAt ?? invoice.createdAt)}
          </p>
          <p className="text-sm">Chave de acesso: {invoice.accessKey ?? "-"}</p>
          <p className="text-sm">Protocolo: {invoice.protocol ?? "-"}</p>
          {invoice.invoiceType !== "NAO_FISCAL" && (
            <p className="mt-2 text-xs">
              Documento gerado no sistema. A transmissao fiscal oficial (SEFAZ/Prefeitura) depende de
              integracao e certificado digital.
            </p>
          )}
        </header>

        <section className="mb-4 text-sm">
          <h2 className="mb-2 text-base font-semibold">Dados do cliente</h2>
          <p>Nome: {invoice.serviceOrder.customer.name}</p>
          <p>Documento: {invoice.serviceOrder.customer.document ?? "-"}</p>
          <p>Telefone: {invoice.serviceOrder.customer.phone ?? "-"}</p>
          <p>Email: {invoice.serviceOrder.customer.email ?? "-"}</p>
          <p>Endereco: {invoice.serviceOrder.customer.address ?? "-"}</p>
        </section>

        <section className="mb-4 text-sm">
          <h2 className="mb-2 text-base font-semibold">Dados do veiculo / OS</h2>
          <p>OS: #{invoice.serviceOrder.number}</p>
          <p>
            Veiculo: {invoice.serviceOrder.vehicle.plate} - {invoice.serviceOrder.vehicle.brand}{" "}
            {invoice.serviceOrder.vehicle.model}
          </p>
          <p>KM entrada: {invoice.serviceOrder.mileageIn ?? "-"}</p>
        </section>

        <section className="mb-4">
          <h2 className="mb-2 text-base font-semibold">Itens</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="border border-black p-2 text-left">Tipo</th>
                <th className="border border-black p-2 text-left">Descricao</th>
                <th className="border border-black p-2 text-left">Qtd</th>
                <th className="border border-black p-2 text-left">Unit.</th>
                <th className="border border-black p-2 text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.serviceOrder.items.map((item) => (
                <tr key={item.id}>
                  <td className="border border-black p-2">{item.itemType}</td>
                  <td className="border border-black p-2">{item.description}</td>
                  <td className="border border-black p-2">{Number(item.quantity)}</td>
                  <td className="border border-black p-2">{money(item.unitPrice)}</td>
                  <td className="border border-black p-2">{money(item.totalPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <footer className="border-t border-black pt-4 text-right">
          <p className="text-sm">Subtotal servicos: {money(invoice.serviceOrder.subtotalServices)}</p>
          <p className="text-sm">Subtotal pecas: {money(invoice.serviceOrder.subtotalParts)}</p>
          <p className="text-lg font-bold">Total: {money(invoice.serviceOrder.totalValue)}</p>
        </footer>
      </main>

      <PrintActions />
    </div>
  );
}
