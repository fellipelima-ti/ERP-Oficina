type PartFormValues = {
  sku: string;
  name: string;
  description: string;
  unit: string;
  category: string;
  costPrice: string;
  salePrice: string;
  stockQuantity: string;
  minimumStock: string;
  active: boolean;
};

type PartFormProps = {
  title: string;
  submitLabel: string;
  action: (formData: FormData) => void | Promise<void>;
  isEdit?: boolean;
  values?: Partial<PartFormValues>;
};

export function PartForm({
  title,
  submitLabel,
  action,
  values,
  isEdit,
}: PartFormProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>

        <form
          action={action}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">SKU</span>
              <input
                name="sku"
                required
                defaultValue={values?.sku ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Nome</span>
              <input
                name="name"
                required
                defaultValue={values?.name ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Descricao</span>
            <textarea
              name="description"
              rows={3}
              defaultValue={values?.description ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Unidade</span>
              <input
                name="unit"
                defaultValue={values?.unit ?? "UN"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Categoria</span>
              <input
                name="category"
                defaultValue={values?.category ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Estoque minimo
              </span>
              <input
                type="number"
                name="minimumStock"
                defaultValue={values?.minimumStock ?? "0"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Custo (R$)
              </span>
              <input
                name="costPrice"
                defaultValue={values?.costPrice ?? "0"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Venda (R$)
              </span>
              <input
                name="salePrice"
                defaultValue={values?.salePrice ?? "0"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Estoque inicial
              </span>
              <input
                type="number"
                name="stockQuantity"
                defaultValue={values?.stockQuantity ?? "0"}
                disabled={isEdit}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:text-slate-500"
              />
            </label>
          </div>

          {isEdit && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                name="active"
                defaultChecked={values?.active ?? true}
              />
              Peca ativa
            </label>
          )}

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
          >
            {submitLabel}
          </button>
        </form>
      </main>
    </div>
  );
}
