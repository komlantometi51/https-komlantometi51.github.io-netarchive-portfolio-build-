import { GraduationCap, Github, Mail, Phone } from "lucide-react";
import type { CSSProperties } from "react";
import { COMPETENCES, CONTACT, PROFIL } from "@/data/profil";
import { TexteDecode } from "./TexteDecode";
import { useReveal } from "@/hooks/useReveal";

/* Fiche d'identite : portrait, enonce, coordonnees et releve de competences.
   Le portrait est servi depuis le domaine du site : la politique de securite
   de contenu n'autorise aucune image distante. */

export function Profil() {
  const refPortrait = useReveal<HTMLDivElement>();

  return (
    <section id="profil" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mb-10">
          <p className="label mb-4 flex items-center gap-2.5">
            <span className="filet-anime h-px w-7 bg-signal/40" />
            Index / 01
          </p>
          <TexteDecode
            as="h2"
            texte="Qui tient cette archive"
            className="block text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.4rem]"
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-14">
          {/* Portrait et coordonnees */}
          <div
            ref={refPortrait}
            className="reveal lg:sticky lg:top-24 lg:self-start"
          >
            <div className="border border-ink-600 bg-ink-850">
              <img
                src={PROFIL.portrait}
                width={460}
                height={460}
                alt={`Portrait de ${PROFIL.nom}`}
                className="block w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="border-t border-ink-600 px-4 py-4">
                <p className="font-display text-[1.25rem] leading-tight font-600 text-chalk">
                  {PROFIL.nom}
                </p>
                <p className="mt-1.5 font-mono text-[0.72rem] tracking-[0.1em] text-signal uppercase">
                  {PROFIL.titre}
                </p>
                <p className="mt-3 flex items-start gap-2 border-t border-ink-700 pt-3 text-[0.8rem] leading-snug text-muted">
                  <GraduationCap
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint"
                    aria-hidden="true"
                  />
                  <span>
                    {PROFIL.niveau}
                    <span className="block text-chalk-dim">{PROFIL.ecole}</span>
                  </span>
                </p>
              </div>
            </div>

            <ul className="mt-2.5 grid gap-2.5">
              <LigneContact
                icone={<Mail className="h-4 w-4" aria-hidden="true" />}
                href={`mailto:${CONTACT.email}`}
                valeur={CONTACT.email}
                libelle="Courriel"
              />
              <LigneContact
                icone={<Phone className="h-4 w-4" aria-hidden="true" />}
                href={CONTACT.telephoneLien}
                valeur={CONTACT.telephone}
                libelle="Téléphone"
              />
              <LigneContact
                icone={<Github className="h-4 w-4" aria-hidden="true" />}
                href={CONTACT.github}
                valeur={`@${PROFIL.pseudo}`}
                libelle="GitHub"
                externe
              />
            </ul>
          </div>

          {/* Enonce et competences */}
          <div>
            <p className="max-w-[58ch] text-[1.08rem] leading-relaxed font-600 text-chalk">
              {PROFIL.accroche}
            </p>

            {PROFIL.bio.map((paragraphe, i) => (
              <p
                key={i}
                className="mt-5 max-w-[62ch] text-[0.95rem] leading-relaxed text-chalk-dim"
              >
                {paragraphe}
              </p>
            ))}

            <p className="mt-6 font-mono text-[0.84rem] text-signal">
              &gt; Ce qui n'est pas documenté n'a pas vraiment été fait.
            </p>

            <div className="mt-10">
              <p className="label mb-5 flex items-center gap-2.5">
                <span className="filet-anime h-px w-7 bg-link/40" />
                Relevé de compétences
              </p>

              <div className="grid gap-px border border-ink-600 bg-ink-600 sm:grid-cols-2 xl:grid-cols-3">
                {COMPETENCES.map((groupe, i) => (
                  <GroupeCarte key={groupe.id} rang={i}>
                    <h3 className="font-mono text-[0.72rem] tracking-[0.12em] text-chalk uppercase">
                      {groupe.titre}
                    </h3>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {groupe.items.map(item => (
                        <li
                          key={item}
                          className="border border-ink-500 px-2 py-1 font-mono text-[0.68rem] leading-snug text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </GroupeCarte>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LigneContact({
  icone,
  href,
  valeur,
  libelle,
  externe,
}: {
  icone: React.ReactNode;
  href: string;
  valeur: string;
  libelle: string;
  externe?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(externe ? { target: "_blank", rel: "noreferrer" } : {})}
        className="bord-anime group flex items-center gap-3 border border-ink-500 px-3.5 py-2.5 transition-colors duration-180 hover:border-signal/45 hover:bg-signal/8"
      >
        <span className="text-faint transition-colors duration-180 group-hover:text-signal">
          {icone}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[0.6rem] tracking-[0.14em] text-faint uppercase">
            {libelle}
          </span>
          <span className="block truncate font-mono text-[0.78rem] text-chalk-dim">
            {valeur}
          </span>
        </span>
      </a>
    </li>
  );
}

function GroupeCarte({
  rang,
  children,
}: {
  rang: number;
  children: React.ReactNode;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bord-anime fiche-vivante reveal bg-ink-850 px-5 py-5 hover:bg-ink-800"
      style={{ "--delai": `${Math.min(rang * 40, 200)}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
