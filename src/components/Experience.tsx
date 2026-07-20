import { experience, skills } from '../content/experience'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-20 bg-hero px-6 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl lg:px-8">
        <SectionHeading
          label="Experiência"
          title="Sistemas reais, restrições reais"
          description="Manutenção e evolução de plataformas em produção — performance, deploy e arquitetura."
          dark
        />

        <ol className="relative mt-16 space-y-0">
          {experience.map((item, index) => (
            <li
              key={item.id}
              className="relative grid gap-6 pb-12 pl-8 last:pb-0 md:grid-cols-[220px_1fr] md:gap-10 md:pl-0"
            >
              {index < experience.length - 1 ? (
                <span
                  className="absolute top-3 left-[5px] h-full w-px bg-white/10 md:left-[109px]"
                  aria-hidden
                />
              ) : null}
              <span
                className="absolute top-1.5 left-0 flex h-3 w-3 items-center justify-center rounded-full border-2 border-accent bg-hero md:left-[103px]"
                aria-hidden
              />

              <div className="md:pt-0.5">
                <p className="font-mono text-[11px] tracking-widest text-hero-muted uppercase">
                  {item.period}
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  {item.org}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2.5 text-sm leading-relaxed text-hero-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 border-t border-white/10 pt-10">
          <p className="font-mono text-xs tracking-widest text-hero-muted uppercase">
            Stack completa
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/70"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
