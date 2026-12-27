import { Github, Mail, Phone } from "lucide-react";

/* Les liens sortants portent rel="noreferrer" : aucune fuite de referent,
   aucun accès a window.opener depuis l'onglet ouvert. */

export function Contact({
  email,
  telephone,
  telephoneLien,
  github,
}: {
  email: string;
  telephone: string;
  telephoneLien: string;
  github: string;
}) {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="bord-anime bord-anime-continu border border-ink-600 bg-ink-800/45">
          <div className="border-b border-ink-600 px-5 py-2.5 sm:px-8">
            <span className="label">Index / 06 — Contact</span>
          </div>

          <div className="grid gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <h2 className="text-[1.9rem] leading-tight font-600 text-chalk sm:text-[2.3rem]">
                Discuter d'un stage,
                <br />
                d'une alternance ou d'un TP
              </h2>
              <p className="mt-5 max-w-[48ch] text-[0.95rem] leading-relaxed text-muted">
                L'archive est ouverte : si une fiche vous intéresse, les
                commandes et la topologie sont consultables et exportables. Pour
                le reste, le plus simple reste un message.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 lg:pt-3">
              {email !== "" && (
                <a
                  href={`mailto:${email}`}
                  className="bord-anime group flex items-center justify-between border border-ink-500 px-4 py-3.5 transition-colors duration-180 hover:border-signal/45 hover:bg-signal/8"
                >
                  <span className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-faint transition-colors duration-180 group-hover:text-signal"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[0.78rem] text-chalk-dim">
                      {email}
                    </span>
                  </span>
                  <span className="font-mono text-[0.66rem] tracking-[0.1em] text-faint uppercase transition-colors duration-180 group-hover:text-signal">
                    Écrire
                  </span>
                </a>
              )}

              {telephone !== "" && (
                <a
                  href={telephoneLien}
                  className="bord-anime group flex items-center justify-between border border-ink-500 px-4 py-3.5 transition-colors duration-180 hover:border-signal/45 hover:bg-signal/8"
                >
                  <span className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 text-faint transition-colors duration-180 group-hover:text-signal"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[0.78rem] text-chalk-dim">
                      {telephone}
                    </span>
                  </span>
                  <span className="font-mono text-[0.66rem] tracking-[0.1em] text-faint uppercase transition-colors duration-180 group-hover:text-signal">
                    Appeler
                  </span>
                </a>
              )}

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="bord-anime group flex items-center justify-between border border-ink-500 px-4 py-3.5 transition-colors duration-180 hover:border-link/45 hover:bg-link/8"
              >
                <span className="flex items-center gap-3">
                  <Github
                    className="h-4 w-4 text-faint transition-colors duration-180 group-hover:text-link"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[0.78rem] text-chalk-dim">
                    @komlantometi51
                  </span>
                </span>
                <span className="font-mono text-[0.66rem] tracking-[0.1em] text-faint uppercase transition-colors duration-180 group-hover:text-link">
                  Ouvrir
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
