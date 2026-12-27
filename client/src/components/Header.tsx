import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Marque } from "./Logo";
import { cn } from "@/lib/utils";

const LIENS = [
  { href: "#profil", label: "Profil" },
  { href: "#parcours", label: "Parcours" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#depots", label: "Dépôts" },
  { href: "#contact", label: "Contact" },
];

export function Header({ demo }: { demo: boolean }) {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200",
        defile
          ? "border-ink-600 bg-ink-850/90 backdrop-blur-md"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <a
          href="#haut"
          className="rounded-sm transition-opacity duration-150 hover:opacity-80"
        >
          <Marque />
          <span className="sr-only">NetArchive — retour en haut</span>
        </a>

        <div className="flex items-center gap-5">
          {demo && (
            <span className="hidden items-center gap-1.5 border border-warn/35 px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.14em] text-warn uppercase sm:inline-flex">
              <span className="pastille-vivante h-1.5 w-1.5 rounded-full bg-warn" />
              Contenu de démonstration
            </span>
          )}

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Principale"
          >
            {LIENS.map(lien => (
              <a
                key={lien.href}
                href={lien.href}
                className="font-mono text-[0.72rem] tracking-[0.12em] text-muted uppercase transition-colors duration-150 hover:text-chalk"
              >
                {lien.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOuvert(v => !v)}
            className="text-muted transition-colors duration-150 hover:text-chalk lg:hidden"
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {ouvert ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {ouvert && (
        <nav
          id="menu-mobile"
          className="border-t border-ink-600 bg-ink-900 lg:hidden"
          aria-label="Principale, mobile"
        >
          <ul className="mx-auto max-w-[1180px] px-5 py-2 sm:px-8">
            {LIENS.map(lien => (
              <li
                key={lien.href}
                className="border-b border-ink-700 last:border-0"
              >
                <a
                  href={lien.href}
                  onClick={() => setOuvert(false)}
                  className="block py-3 font-mono text-[0.78rem] tracking-[0.1em] text-chalk-dim uppercase"
                >
                  {lien.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
