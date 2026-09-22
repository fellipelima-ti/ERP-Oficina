import { loginAction } from "./actions";

type Props = {
  searchParams: Promise<{ error?: string; from?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const from = params.from && params.from.startsWith("/") ? params.from : "/";
  const demoEmail = process.env.NEXT_PUBLIC_DEMO_LOGIN_EMAIL;
  const demoPassword = process.env.NEXT_PUBLIC_DEMO_LOGIN_PASSWORD;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
        <h1 className="mb-1 text-2xl font-semibold">Sistema de Oficina</h1>
        <p className="mb-6 text-sm text-slate-400">
          Entre com seu usuario para continuar.
        </p>

        {demoEmail && demoPassword && (
          <div className="mb-4 rounded-lg border border-blue-800 bg-blue-950/40 px-3 py-2 text-sm text-blue-200">
            <p className="font-medium">Ambiente de demonstracao</p>
            <p className="mt-1">
              Email: <span className="font-mono">{demoEmail}</span>
            </p>
            <p>
              Senha: <span className="font-mono">{demoPassword}</span>
            </p>
          </div>
        )}

        {params.error && (
          <p className="mb-4 rounded-lg border border-red-800 bg-red-950/50 px-3 py-2 text-sm text-red-300">
            Email ou senha invalidos.
          </p>
        )}

        <form action={loginAction} className="space-y-4">
          <input type="hidden" name="from" value={from} />
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Email</span>
            <input
              name="email"
              type="email"
              required
              autoFocus
              autoComplete="username"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Senha</span>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-blue-500"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
