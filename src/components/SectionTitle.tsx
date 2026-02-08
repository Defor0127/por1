interface SectionTitleProps {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <header className="mb-section-sm">
      <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-sm sm:text-base mt-4 text-current/70 tracking-normal">
          {subtitle}
        </p>
      )}
    </header>
  )
}
