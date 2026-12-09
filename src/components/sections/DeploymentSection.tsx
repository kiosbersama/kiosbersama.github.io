import { Check, Server, Cloud, Building2 } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { links, CLOUD_STATUS } from '../../data/links'

const cloudLabel = CLOUD_STATUS === 'available' ? 'Mulai Sekarang' : 'Daftar Tunggu'

export function DeploymentSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="pricing-title"
          eyebrow="Harga & Deployment"
          title="Pasang sendiri, atau biarkan kami yang menjalankan"
          description="Dua model deployment. Harga, masa uji coba, dan batas paket baru dipublikasikan setelah benar-benar ada."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border border-line bg-white p-7">
            <Server className="size-8 text-brand" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-extrabold">Komunitas / Self-Hosted</h3>
            <p className="mt-2 text-2xl font-extrabold text-indigo-deep">Perangkat lunak gratis</p>
            <p className="text-sm text-muted">Biaya infrastruktur dan operasional ditanggung terpisah.</p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink">
              {[
                'Akses kode sumber, sesuai lisensi yang telah dikonfirmasi',
                'Anda mengelola server, deployment, pencadangan, dan pembaruan',
                'Dukungan komunitas hanya jika saluran komunitas tersedia',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <Button href={links.repo} variant="secondary" className="mt-6">
              Lihat Kode Sumber
            </Button>
          </article>

          <article className="flex flex-col rounded-3xl border-2 border-brand bg-white p-7 shadow-lg shadow-indigo-900/10">
            <Cloud className="size-8 text-brand" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-extrabold">Cloud Terkelola</h3>
            <p className="mt-2 text-2xl font-extrabold text-indigo-deep">Harga akan diumumkan</p>
            <p className="text-sm text-muted">Ketersediaan dan ketentuan cloud bergantung pada peluncuran yang sebenarnya.</p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink">
              {[
                'Hosting dan infrastruktur dikelola oleh penyedia layanan',
                'Pencadangan, SSL, pembaruan, dan dukungan baru dicantumkan setelah benar-benar termasuk',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <Button href={links.cloudWaitlist} className="mt-6">
              {cloudLabel}
            </Button>
          </article>
        </div>

        <div className="mx-auto mt-6 flex max-w-5xl flex-col items-start gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center">
          <Building2 className="size-8 shrink-0 text-accent" aria-hidden="true" />
          <div className="flex-1">
            <h3 className="font-bold">Enterprise / Kustom</h3>
            <p className="text-sm text-muted">Butuh sesuatu yang spesifik? Hubungi kami untuk berdiskusi. SLA, infrastruktur khusus, atau dukungan kustom belum dijanjikan di sini.</p>
          </div>
          <Button href={links.contact} variant="secondary">
            Hubungi Kami
          </Button>
        </div>
      </div>
    </section>
  )
}
