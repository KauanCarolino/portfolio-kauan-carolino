import { otherProjects, projects } from '../content/projects'
import { SectionHeading } from './SectionHeading'

function ProjectIcon({ kind }: { kind: 'code' | 'case-study' }) {
  if (kind === 'case-study') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="scroll-mt-20 bg-bg px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl lg:px-8">
        <SectionHeading
          label="Projetos"
          title="Engenharia em evidência"
          description="Poucos projetos, bem documentados — impacto de produção, não lista de CRUDs."
        />

        <div className="mt-16 space-y-6">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:shadow-lg hover:shadow-black/5 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                <div className="lg:w-2/5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-muted">
                        <ProjectIcon kind={project.kind} />
                      </span>
                      <div>
                        <span className="font-mono text-xs font-medium text-fg-subtle">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-xl font-bold tracking-tight text-fg">
                          {project.name}
                        </h3>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-bg px-3 py-1 font-mono text-[10px] font-medium tracking-wide text-fg-muted uppercase">
                      {project.kind === 'case-study' ? 'Case study' : 'Código'}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                    {project.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-accent-hover"
                  >
                    Ver no GitHub
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                </div>

                <div className="lg:w-3/5">
                  <p className="font-mono text-[10px] font-medium tracking-widest text-fg-subtle uppercase">
                    Impacto
                  </p>
                  <ul className="mt-3 space-y-3">
                    {project.impacts.map((impact) => (
                      <li
                        key={impact}
                        className="flex gap-3 text-sm leading-relaxed text-fg-muted"
                      >
                        <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-muted">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-accent">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        {impact}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h3 className="text-lg font-bold text-fg">Outros repositórios</h3>
          <p className="mt-1 text-sm text-fg-muted">
            Projetos secundários — lista completa no GitHub.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {otherProjects.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link flex items-center justify-between rounded-lg border border-transparent px-4 py-3 transition hover:border-border hover:bg-bg"
                >
                  <span className="text-sm font-medium text-fg group-hover/link:text-accent">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {item.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/KauanCarolino?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Ver todos no GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
