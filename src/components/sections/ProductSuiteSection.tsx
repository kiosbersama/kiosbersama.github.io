import { useRef, useState, type KeyboardEvent } from 'react'
import { Check } from 'lucide-react'
import { products, type ProductId } from '../../data/products'
import { SectionHeading } from '../ui/SectionHeading'
import { ProductPreview } from '../ui/ProductPreview'
import { StatusBadge } from '../ui/StatusBadge'
import { Button } from '../ui/Button'

export function ProductSuiteSection() {
  const [active, setActive] = useState<ProductId>('marketplace')
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const product = products.find((p) => p.id === active) ?? products[0]

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number
    if (e.key === 'ArrowRight') next = (index + 1) % products.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + products.length) % products.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = products.length - 1
    else return
    e.preventDefault()
    setActive(products[next].id)
    tabRefs.current[products[next].id]?.focus()
  }

  return (
    <section id="products" aria-labelledby="products-title" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="products-title"
          eyebrow="Produk"
          title="Tiga produk, satu arah platform"
          description="Pilih saluran yang sesuai dengan bisnis Anda saat ini. Ketiga produk dirancang untuk berbagi data dan logika commerce seiring waktu."
        />

        <div role="tablist" aria-label="Produk Kios Bersama" className="mx-auto mt-10 flex max-w-2xl flex-col gap-2 rounded-2xl border border-line bg-slate-50 p-1.5 sm:flex-row">
          {products.map((p, i) => {
            const selected = p.id === active
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[p.id] = el
                }}
                role="tab"
                id={`tab-${p.id}`}
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(p.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`min-h-11 flex-1 rounded-xl px-4 text-sm font-semibold transition-colors ${
                  selected ? 'bg-brand text-white shadow' : 'text-muted hover:bg-white hover:text-ink'
                }`}
              >
                {p.shortName}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${product.id}`}
          aria-labelledby={`tab-${product.id}`}
          tabIndex={0}
          className="mt-10 grid items-start gap-10 lg:grid-cols-2"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-extrabold text-ink">{product.name}</h3>
              <StatusBadge status={product.status} />
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted">{product.summary}</p>

            <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-indigo-deep">Cocok untuk</h4>
            <p className="mt-1.5 text-muted">{product.audience}</p>

            <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-indigo-deep">Kasus penggunaan utama</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {product.useCases.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-indigo-deep">Kemampuan utama</h4>
            <ul className="mt-2 space-y-2">
              {product.capabilities.map((c) => (
                <li key={c} className="flex gap-2.5 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            {product.note && <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">{product.note}</p>}

            <div className="mt-6">
              <Button href="#architecture" variant="secondary">
                {product.cta}
              </Button>
            </div>
          </div>
          <ProductPreview id={product.id} />
        </div>
      </div>
    </section>
  )
}
