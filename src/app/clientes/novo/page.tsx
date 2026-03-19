import Link from "next/link";
import { createCustomer } from "../actions";
import { CustomerForm } from "../CustomerForm";

export default function NewCustomerPage() {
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
        title="Novo cliente"
        submitLabel="Salvar cliente"
        action={createCustomer}
      />
    </>
  );
}
