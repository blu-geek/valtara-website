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
  const alignment =
    align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="font-body text-brand-blue text-sm font-normal tracking-wide uppercase">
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
