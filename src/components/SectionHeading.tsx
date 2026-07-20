interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  dark?: boolean
}

export function SectionHeading({
  label,
  title,
  description,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p
        className={`font-mono text-xs font-medium tracking-widest uppercase ${
          dark ? 'text-accent-muted' : 'text-accent'
        }`}
      >
        {label}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-fg'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed ${
            dark ? 'text-hero-muted' : 'text-fg-muted'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
