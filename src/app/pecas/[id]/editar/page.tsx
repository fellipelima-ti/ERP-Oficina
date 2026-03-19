import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PartForm } from "@/app/pecas/PartForm";
import { updatePart } from "@/app/pecas/actions";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPartPage({ params }: Props) {
  const { id } = await params;

  const part = await prisma.part.findUnique({
    where: { id },
  });

  if (!part) {
    notFound();
  }

  const updateAction = updatePart.bind(null, id);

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
      <PartForm
        title={`Editar peca: ${part.name}`}
        submitLabel="Atualizar peca"
        action={updateAction}
        isEdit
        values={{
          sku: part.sku,
          name: part.name,
          description: part.description ?? "",
          unit: part.unit,
          category: part.category ?? "",
          costPrice: Number(part.costPrice).toString(),
          salePrice: Number(part.salePrice).toString(),
          stockQuantity: Number(part.stockQuantity).toString(),
          minimumStock: Number(part.minimumStock).toString(),
          active: part.active,
        }}
      />
    </>
  );
}
