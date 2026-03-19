"use client";

export function PrintActions() {
  return (
    <div className="mx-auto mt-4 flex max-w-3xl gap-3 print:hidden">
      <button
        onClick={() => window.print()}
        className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        Imprimir
      </button>
      <a
        href="/fiscal"
        className="rounded border border-slate-400 px-4 py-2 text-sm hover:bg-slate-100"
      >
        Voltar
      </a>
    </div>
  );
}
