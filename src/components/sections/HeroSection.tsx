import { ArrowRight, Boxes, ClipboardList, Package, ShoppingBag, Store } from 'lucide-react'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/GithubIcon'
import { links } from '../../data/links'
import logo from '../../assets/logo-full.webp'

const channels = [
  { name: 'Marketplace', icon: ShoppingBag, color: 'text-brand bg-indigo-50' },
  { name: 'Toko Online', icon: Store, color: 'text-sky-700 bg-sky-50' },
  { name: 'Kasir POS', icon: ClipboardList, color: 'text-orange-700 bg-orange-50' },
]

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-120 bg-linear-to-b from-indigo-50 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 text-sm font-semibold text-brand">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            Sumber terbuka · Opsi self-hosted &amp; cloud terkelola
          </p>
          <h1 id="hero-title" className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Satu Platform Commerce. <span className="text-brand">Tiga Cara untuk Tumbuh.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Jalankan marketplace multi-penjual, luncurkan toko online sendiri, dan kelola penjualan di toko fisik dengan platform commerce yang dirancang untuk menyatukan seluruh saluran penjualan Anda.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#products" size="lg">
              Jelajahi Platform <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button href={links.repo} size="lg" variant="secondary">
              <GithubIcon className="size-5" /> Lihat Kode Sumber
            </Button>
          </div>
          <p className="mt-4 max-w-xl text-sm text-muted">
            Ketersediaan cloud dan ketentuan uji coba bergantung pada layanan yang sebenarnya dan belum diumumkan.
          </p>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-line bg-white p-5 shadow-xl shadow-indigo-900/10 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink">Inti commerce bersama</p>
              <span className="rounded-full border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-900">
                Pratinjau produk · ilustratif
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {channels.map(({ name, icon: Icon, color }) => (
                <div key={name} className="rounded-xl border border-line p-3 text-center">
                  <span className={`mx-auto grid size-10 place-items-center rounded-lg ${color}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-2 text-xs font-semibold text-ink sm:text-sm">{name}</p>
                </div>
              ))}
            </div>
            <div className="my-3 flex justify-center" aria-hidden="true">
              <div className="h-6 w-px bg-line" />
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-xl bg-indigo-deep p-4 text-white">
              {[
                { label: 'Katalog', icon: Package },
                { label: 'Pesanan', icon: ClipboardList },
                { label: 'Stok', icon: Boxes },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="text-center">
                  <Icon className="mx-auto size-5 text-orange-300" aria-hidden="true" />
                  <p className="mt-1.5 text-xs font-semibold sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              Diagram konseptual arsitektur yang dituju. Bukan data perusahaan yang sebenarnya; perilakunya bergantung pada apa yang sudah diimplementasikan.
            </p>
          </div>
          <img
            src={logo}
            alt="Maskot Kios Bersama memegang tablet berisi keranjang belanja dan mesin kasir"
            width={160}
            height={160}
            className="absolute -bottom-6 -right-2 hidden size-28 rounded-2xl border border-line bg-white object-cover shadow-lg sm:block lg:-right-6 lg:size-36"
          />
        </div>
      </div>
    </section>
  )
}
