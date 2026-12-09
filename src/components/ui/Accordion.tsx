import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface AccordionEntry {
  id: string
  title: string
  content: string
}

export function Accordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const uid = useId()

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((item) => {
        const open = openId === item.id
        const buttonId = `${uid}-btn-${item.id}`
        const panelId = `${uid}-panel-${item.id}`
        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink hover:bg-slate-50"
              >
                <span>{item.title}</span>
                <ChevronDown aria-hidden="true" className={`size-5 shrink-0 text-brand transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="px-5 pb-5 text-base leading-relaxed text-muted">
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
