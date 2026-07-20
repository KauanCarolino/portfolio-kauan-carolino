import { skills } from '../content/experience'

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-hero px-6 pt-16 pb-24"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-60" aria-hidden />

      <div
        className="pointer-events-none absolute top-1/4 -left-32 h-[500px] w-[500px] animate-pulse-glow rounded-full bg-accent-glow blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[400px] w-[400px] rounded-full bg-[#6366f120] blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl lg:px-8">
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs text-hero-muted">
            Disponível para oportunidades
          </span>
        </div>

        <h1 className="animate-fade-up-1 mt-8 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
          Olá, sou{' '}
          <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            Kauan Carolino
          </span>
        </h1>

        <p className="animate-fade-up-2 mt-6 max-w-2xl text-lg leading-relaxed text-hero-muted sm:text-xl">
          Desenvolvedor Full Stack especializado em{' '}
          <span className="font-medium text-white">Django</span>,{' '}
          <span className="font-medium text-white">React</span>,{' '}
          <span className="font-medium text-white">PostgreSQL</span> e{' '}
          <span className="font-medium text-white">Docker</span> — com foco em
          sistemas web em produção.
        </p>

        <div className="animate-fade-up-3 mt-10 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-hover"
          >
            Ver projetos
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            Entrar em contato
          </a>
        </div>

        <div className="animate-fade-up-4 mt-16 border-t border-white/10 pt-8">
          <p className="font-mono text-xs tracking-widest text-hero-muted uppercase">
            Stack principal
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.slice(0, 8).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/80"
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
