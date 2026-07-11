interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-body font-normal uppercase tracking-wide text-brand-blue">
          {eyebrow}
        </span>
      )}
      <h2 className="text-[45.28px] leading-[47.09px]">{title}</h2>
      {description && (
        <p className="max-w-2xl text-base text-black/70">{description}</p>
      )}
    </div>
  )
}