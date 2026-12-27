import { Marque } from "./Logo";

export function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-600 py-8">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-5 px-5 sm:px-8 md:flex-row md:items-center">
        <Marque />
        <p className="flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.1em] text-faint uppercase">
          Archive technique / {annee} / Statut : en ligne
          <span className="pastille-vivante h-1.5 w-1.5 rounded-full bg-signal" />
        </p>
      </div>
    </footer>
  );
}
