import { contact } from '../content/experience'
import { SectionHeading } from './SectionHeading'

const links = [
  {
    label: contact.githubLabel,
    href: contact.github,
    description: 'Repositórios e projetos open source',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: contact.linkedinLabel,
    href: contact.linkedin,
    description: 'Perfil profissional e rede',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const

export function Contact() {
  return (
    <section id="contato" className="scroll-mt-20 bg-bg px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl lg:px-8">
        <SectionHeading
          label="Contato"
          title="Vamos conversar"
          description="Aberto a oportunidades em backend, full stack e sistemas web em produção."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-6 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-accent transition group-hover:bg-accent group-hover:text-white">
                {link.icon}
              </span>
              <div>
                <p className="font-semibold text-fg group-hover:text-accent">
                  {link.label}
                </p>
                <p className="mt-1 text-sm text-fg-muted">{link.description}</p>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="ml-auto mt-1 shrink-0 text-fg-subtle transition group-hover:text-accent"
              >
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-fg-subtle sm:flex-row lg:px-8">
        <p>© {new Date().getFullYear()} Kauan Carolino</p>
        <p className="flex items-center gap-1.5">
          <span className="font-mono text-xs">Built with React + Tailwind</span>
          <span aria-hidden>·</span>
          <a
            href="https://github.com/KauanCarolino/portfolio-kauan-carolino"
            className="font-medium text-fg-muted transition hover:text-accent"
            target="_blank"
            rel="noreferrer"
          >
            Código fonte
          </a>
        </p>
      </div>
    </footer>
  )
}
