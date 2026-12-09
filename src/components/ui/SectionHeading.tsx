import type { ReactNode } from 'react'

interface Props {
  id?: string
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
  dark?: boolean
}

export function SectionHeading({ id, eyebrow, title, description, align = 'center', dark = false }: Props) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-bold uppercase tracking-wider ${dark ? 'text-orange-300' : 'text-brand'}`}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </div>
  )
}
