import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#08080c] text-white p-6 text-center gap-4">
      <p className="text-xs uppercase tracking-widest text-zinc-400">404</p>
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-xl bg-[#9a19f5] text-white text-sm font-medium"
      >
        Voltar ao início
      </Link>
    </div>
  );
}
