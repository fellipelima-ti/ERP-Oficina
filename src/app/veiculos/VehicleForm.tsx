type CustomerOption = {
  id: string;
  name: string;
};

type VehicleFormValues = {
  customerId: string;
  plate: string;
  brand: string;
  model: string;
  year: string;
  color: string;
  fuelType: string;
  transmission: string;
  mileage: string;
  chassis: string;
  renavam: string;
};

type VehicleFormProps = {
  title: string;
  submitLabel: string;
  action: (formData: FormData) => void | Promise<void>;
  customers: CustomerOption[];
  values?: Partial<VehicleFormValues>;
};

export function VehicleForm({
  title,
  submitLabel,
  action,
  customers,
  values,
}: VehicleFormProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>

        <form
          action={action}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Cliente</span>
            <select
              name="customerId"
              required
              defaultValue={values?.customerId ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            >
              <option value="">Selecione um cliente</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Placa</span>
              <input
                name="plate"
                required
                defaultValue={values?.plate ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Ano</span>
              <input
                type="number"
                name="year"
                defaultValue={values?.year ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Marca</span>
              <input
                name="brand"
                required
                defaultValue={values?.brand ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Modelo</span>
              <input
                name="model"
                required
                defaultValue={values?.model ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Cor</span>
              <input
                name="color"
                defaultValue={values?.color ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Combustivel
              </span>
              <input
                name="fuelType"
                defaultValue={values?.fuelType ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Cambio</span>
              <input
                name="transmission"
                defaultValue={values?.transmission ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">KM</span>
              <input
                type="number"
                name="mileage"
                defaultValue={values?.mileage ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Chassi</span>
              <input
                name="chassis"
                defaultValue={values?.chassis ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Renavam</span>
              <input
                name="renavam"
                defaultValue={values?.renavam ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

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
