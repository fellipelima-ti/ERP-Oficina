import Link from "next/link";
import { UserRole } from "@prisma/client";
import { saveFiscalSettings } from "./actions";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function FiscalSettingsPage() {
  await requireRole([UserRole.ADMIN, UserRole.GERENTE]);
  const company = await prisma.companyProfile.findFirst();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="mb-4">
          <Link
            href="/"
            className="text-sm text-slate-300 underline underline-offset-4"
          >
            Voltar para inicio
          </Link>
        </div>
        <h1 className="mb-2 text-2xl font-semibold">Configuracao Fiscal</h1>
        <p className="mb-6 text-sm text-slate-400">
          Base obrigatoria para emissao oficial de NF-e/NFS-e com impressora fiscal.
        </p>

        <form
          action={saveFiscalSettings}
          className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <h2 className="text-lg font-semibold">Empresa emitente</h2>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Razao social *
              </span>
              <input
                name="legalName"
                required
                defaultValue={company?.legalName ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Nome fantasia
              </span>
              <input
                name="tradeName"
                defaultValue={company?.tradeName ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">CNPJ *</span>
              <input
                name="cnpj"
                required
                defaultValue={company?.cnpj ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">IE</span>
              <input
                name="ie"
                defaultValue={company?.ie ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">IM</span>
              <input
                name="im"
                defaultValue={company?.im ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Telefone</span>
              <input
                name="phone"
                defaultValue={company?.phone ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Email</span>
              <input
                name="email"
                type="email"
                defaultValue={company?.email ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <h3 className="pt-2 text-base font-semibold">Endereco fiscal</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm text-slate-300">Rua *</span>
              <input
                name="addressStreet"
                required
                defaultValue={company?.addressStreet ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Numero *</span>
              <input
                name="addressNumber"
                required
                defaultValue={company?.addressNumber ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm text-slate-300">Bairro *</span>
              <input
                name="addressDistrict"
                required
                defaultValue={company?.addressDistrict ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Cidade *</span>
              <input
                name="addressCity"
                required
                defaultValue={company?.addressCity ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">UF *</span>
              <input
                name="addressState"
                required
                maxLength={2}
                defaultValue={company?.addressState ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 uppercase outline-none focus:border-blue-500"
              />
            </label>
          </div>
          <label className="block md:max-w-xs">
            <span className="mb-1 block text-sm text-slate-300">CEP *</span>
            <input
              name="addressZipCode"
              required
              defaultValue={company?.addressZipCode ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>

          <h3 className="pt-2 text-base font-semibold">Parametrizacao NF-e</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Regime</span>
              <input
                name="taxRegime"
                defaultValue={company?.taxRegime ?? "SIMPLES_NACIONAL"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Ambiente</span>
              <select
                name="fiscalEnvironment"
                defaultValue={company?.fiscalEnvironment ?? "HOMOLOGACAO"}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              >
                <option value="HOMOLOGACAO">Homologacao</option>
                <option value="PRODUCAO">Producao</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Serie</span>
              <input
                type="number"
                min={1}
                name="nfeSeries"
                defaultValue={company?.nfeSeries ?? 1}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Ultimo numero NF-e
              </span>
              <input
                type="number"
                min={0}
                name="nfeLastNumber"
                defaultValue={company?.nfeLastNumber ?? 0}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1 block text-sm text-slate-300">
                Caminho do certificado A1 (.pfx)
              </span>
              <input
                name="certificatePath"
                defaultValue={company?.certificatePath ?? ""}
                placeholder="C:\\certificados\\empresa.pfx"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Senha certificado
              </span>
              <input
                name="certificatePassword"
                type="password"
                defaultValue={company?.certificatePassword ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">
                Provedor fiscal/API
              </span>
              <input
                name="providerName"
                defaultValue={company?.providerName ?? ""}
                placeholder="Ex: Focus NFe, Tecnospeed, PlugNotas"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
              />
            </label>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
          >
            Salvar configuracao fiscal
          </button>
        </form>
      </main>
    </div>
  );
}
