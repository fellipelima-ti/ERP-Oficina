import Link from "next/link";
import { createPart } from "../actions";
import { PartForm } from "../PartForm";

export default function NewPartPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-6 pt-6">
        <Link
          href="/pecas"
          className="text-sm text-slate-300 underline underline-offset-4"
        >
          Voltar para pecas
        </Link>
      </div>
      <PartForm title="Nova peca" submitLabel="Salvar peca" action={createPart} />
    </>
  );
}
