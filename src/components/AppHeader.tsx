import Link from "next/link";
import { getSession } from "@/lib/auth";
import { logoutAction } from "@/app/login/actions";

const ROLE_LABELS: Record<string, string> = {
  ADMIN: "Administrador",
  GERENTE: "Gerente",
  ATENDENTE: "Atendente",
  MECANICO: "Mecanico",
  FINANCEIRO: "Financeiro",
};

export async function AppHeader() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  return (
    <header className="border-b border-slate-800 bg-slate-950 px-6 py-3 text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <Link href="/" className="text-sm font-semibold hover:text-blue-400">
          Sistema de Oficina
        </Link>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span>
            {session.name}{" "}
            <span className="text-slate-600">
              ({ROLE_LABELS[session.role] ?? session.role})
            </span>
          </span>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
            >
              Sair
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
