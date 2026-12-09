import { Cloud, Link2, Puzzle, Unlock, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'

interface Benefit {
  title: string
  body: string
  icon: LucideIcon
}

const benefits: Benefit[] = [
  {
    title: 'Sumber Terbuka dan Dapat Dikembangkan',
    body: 'Periksa dan sesuaikan kode sumber di bawah lisensi proyek yang sebenarnya, sehingga Anda memahami cara kerja toko Anda.',
    icon: Unlock,
  },
  {
    title: 'Alur Kerja Commerce yang Terhubung',
    body: 'Menyatukan alur kerja online dan toko fisik dalam satu arah produk, dengan integrasi dan sinkronisasi yang dijelaskan secara akurat.',
    icon: Link2,
  },
  {
    title: 'Modular dan Mudah Diintegrasikan',
    body: 'Dirancang untuk mendukung pembayaran, pengiriman, tema, dan ekstensi. Integrasi yang sudah ada akan dipisahkan dari titik ekstensi yang masih direncanakan.',
    icon: Puzzle,
  },
  {
    title: 'Pilih Cara Deployment Anda',
    body: 'Pasang sendiri di infrastruktur yang Anda kendalikan, atau pilih cloud terkelola jika dan ketika layanan itu tersedia.',
    icon: Cloud,
  },
]

export function BenefitsSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="features-title" eyebrow="Fitur" title="Mengapa Kios Bersama" description="Semangat platform commerce yang mudah dikembangkan seperti OpenCart, dalam produk yang modern dan terpadu." />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, body, icon: Icon }) => (
            <li key={title} className="rounded-2xl border border-line bg-page p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-indigo-100 text-brand">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
