import { ArrowDown, ArrowUpDown, Boxes, ClipboardList, Package, ShoppingBag, Store } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'

const channels = [
  { name: 'Marketplace', note: 'Multi-penjual, B2B & B2C', icon: ShoppingBag },
  { name: 'Toko Online', note: 'Etalase B2C mandiri', icon: Store },
  { name: 'Kasir POS', note: 'Kasir di toko fisik', icon: ClipboardList },
]
const core = [
  { name: 'Katalog', icon: Package },
  { name: 'Pesanan', icon: ClipboardList },
  { name: 'Stok', icon: Boxes },
]

export function UnifiedCommerceSection() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="architecture-title"
          eyebrow="Arsitektur"
          title="Satu Inti Commerce untuk Semua Saluran Penjualan"
          description="Manfaat yang dituju adalah alur kerja yang lebih sedikit terpisah dan gambaran produk, pesanan, serta stok yang lebih jelas. Perilaku sinkronisasi akan didokumentasikan sesuai dengan yang benar-benar dibangun."
        />

        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-line bg-white p-5 sm:p-8">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-wider text-muted">Saluran penjualan</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {channels.map(({ name, note, icon: Icon }) => (
              <div key={name} className="rounded-2xl border border-line bg-slate-50 p-4 text-center">
                <Icon className="mx-auto size-6 text-brand" aria-hidden="true" />
                <p className="mt-2 font-bold text-ink">{name}</p>
                <p className="text-sm text-muted">{note}</p>
              </div>
            ))}
          </div>

          <div className="my-4 flex flex-col items-center gap-1 text-sm font-medium text-muted">
            <span className="flex items-center gap-2">
              <ArrowUpDown className="size-5 text-accent" aria-hidden="true" />
              Aliran data dua arah (direncanakan)
            </span>
            <ArrowDown className="size-4 sm:hidden" aria-hidden="true" />
          </div>

          <div className="rounded-2xl bg-indigo-deep p-5 text-white">
            <p className="text-center text-xs font-bold uppercase tracking-wider text-orange-300">Inti commerce bersama</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {core.map(({ name, icon: Icon }) => (
                <div key={name} className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-3 font-semibold">
                  <Icon className="size-5 text-orange-300" aria-hidden="true" />
                  {name}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-sm text-muted">
            Diagram konseptual arsitektur yang direncanakan. Katalog, pesanan, dan stok bersama hanya didukung sejauh yang sudah diimplementasikan.
          </p>
        </div>
      </div>
    </section>
  )
}
