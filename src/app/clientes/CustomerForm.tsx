type CustomerFormValues = {
  name: string;
  document: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

type CustomerFormProps = {
  title: string;
  submitLabel: string;
  values?: Partial<CustomerFormValues>;
  action: (formData: FormData) => void | Promise<void>;
};

export function CustomerForm({
  title,
  submitLabel,
  action,
  values,
}: CustomerFormProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>

        <form
          action={action}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Nome</span>
            <input
              name="name"
              required
              defaultValue={values?.name ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Documento</span>
              <input
                name="document"
                defaultValue={values?.document ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Telefone</span>
              <input
                name="phone"
                defaultValue={values?.phone ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Email</span>
            <input
              type="email"
              name="email"
              defaultValue={values?.email ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Endereco</span>
            <input
              name="address"
              defaultValue={values?.address ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Observacoes</span>
            <textarea
              name="notes"
              defaultValue={values?.notes ?? ""}
              rows={4}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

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
