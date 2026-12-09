import { Barcode, Boxes, CreditCard, Package, Receipt, Search, ShoppingCart, Store, Tag, Users } from 'lucide-react'
import type { ProductId } from '../../data/products'

/** Illustrative mockups only. Figures are placeholders, not real data. */
function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-lg shadow-indigo-900/5">
      <div className="flex items-center gap-2 border-b border-line bg-slate-50 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-300" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-amber-300" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
        <span className="ml-2 truncate text-xs font-medium text-muted">{title}</span>
      </div>
      <div className="p-4">{children}</div>
      <figcaption className="border-t border-line bg-slate-50 px-4 py-2 text-xs text-muted">
        Antarmuka ilustratif — bukan tangkapan layar asli, angka hanyalah contoh.
      </figcaption>
    </figure>
  )
}

function Bar({ w, className = 'bg-slate-200' }: { w: string; className?: string }) {
  return <div className={`h-2.5 rounded-full ${className}`} style={{ width: w }} />
}

function Marketplace() {
  const rows = [
    ['Penjual A', 'Grosir', 'Tingkat 1–3'],
    ['Penjual B', 'Ritel', 'Tunggal'],
    ['Penjual C', 'Keduanya', 'Tingkat 1–2'],
  ]
  return (
    <Frame title="Admin marketplace">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-indigo-deep">
        <Users className="size-4" aria-hidden="true" /> Penjual
      </div>
      <ul className="space-y-2">
        {rows.map(([name, type, price]) => (
          <li key={name} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs sm:text-sm">
            <span className="font-semibold">{name}</span>
            <span className="text-muted">{type}</span>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-medium text-brand">{price}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        {['Jml 1+', 'Jml 10+', 'Jml 50+'].map((t, i) => (
          <div key={t} className="rounded-lg bg-slate-50 p-2">
            <Tag className="mx-auto mb-1 size-4 text-accent" aria-hidden="true" />
            <div className="font-semibold">{t}</div>
            <div className="text-muted">Tingkat harga {i + 1}</div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

function Storefront() {
  return (
    <Frame title="Etalase toko">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-bold text-indigo-deep">
          <Store className="size-4" aria-hidden="true" /> Merek Anda
        </span>
        <ShoppingCart className="size-4 text-muted" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="rounded-lg border border-line p-2">
            <div className="mb-2 grid aspect-square place-items-center rounded-md bg-linear-to-br from-indigo-100 to-sky-100">
              <Package className="size-6 text-brand" aria-hidden="true" />
            </div>
            <Bar w="80%" />
            <div className="mt-1.5">
              <Bar w="45%" className="bg-orange-200" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-brand">
        <span>Kode promo terpasang</span>
        <CreditCard className="size-4" aria-hidden="true" />
      </div>
    </Frame>
  )
}

function Pos() {
  return (
    <Frame title="Terminal kasir POS">
      <div className="grid gap-3 sm:grid-cols-5">
        <div className="sm:col-span-3">
          <div className="mb-2 flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-muted">
            <Search className="size-4" aria-hidden="true" /> Cari atau pindai produk
            <Barcode className="ml-auto size-4" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="grid aspect-4/3 place-items-center rounded-lg bg-slate-50">
                <Boxes className="size-5 text-sky-accent" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-line p-3 sm:col-span-2">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-indigo-deep">
            <Receipt className="size-4" aria-hidden="true" /> Transaksi saat ini
          </div>
          <div className="space-y-2">
            <Bar w="90%" />
            <Bar w="70%" />
            <Bar w="80%" />
          </div>
          <div className="mt-4 rounded-md bg-brand py-2 text-center text-xs font-semibold text-white">Bayar</div>
        </div>
      </div>
    </Frame>
  )
}

export function ProductPreview({ id }: { id: ProductId }) {
  if (id === 'marketplace') return <Marketplace />
  if (id === 'storefront') return <Storefront />
  return <Pos />
}
