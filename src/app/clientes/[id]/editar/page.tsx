import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CustomerForm } from "@/app/clientes/CustomerForm";
import { updateCustomer } from "@/app/clientes/actions";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditCustomerPage({ params }: Props) {
  const { id } = await params;

  const customer = await prisma.customer.findUnique({
    where: { id },
  });

  if (!customer) {
    notFound();
  }

  const updateAction = updateCustomer.bind(null, id);

  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-6 pt-6">
        <Link
          href="/clientes"
          className="text-sm text-slate-300 underline underline-offset-4"
        >
          Voltar para clientes
        </Link>
      </div>
      <CustomerForm
        title={`Editar cliente: ${customer.name}`}
        submitLabel="Atualizar cliente"
        action={updateAction}
        values={{
          name: customer.name,
          document: customer.document ?? "",
          phone: customer.phone ?? "",
          email: customer.email ?? "",
          address: customer.address ?? "",
          notes: customer.notes ?? "",
        }}
      />
    </>
  );
}
