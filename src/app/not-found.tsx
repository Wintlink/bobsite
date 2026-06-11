import Link from "next/link";
import { Mascot } from "@/components/Mascot";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center overflow-hidden bg-cream px-6 py-20 text-center">
      <div className="relative">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure/10 blur-3xl" />
        <Mascot size={170} className="mx-auto" />
        <h1 className="mt-8 font-display text-6xl font-semibold text-ink sm:text-7xl">404</h1>
        <p className="mx-auto mt-4 max-w-sm text-muted">
          Hmm… cet espace semble introuvable. Il a peut-être déjà été réservé.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Retour à l&apos;accueil
          </Link>
          <Link href="/espaces" className="btn-ghost">
            Explorer les espaces
          </Link>
        </div>
      </div>
    </main>
  );
}
