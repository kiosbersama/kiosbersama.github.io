import { BookOpen, GitPullRequest, Scale, Bug } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { GithubIcon } from '../ui/GithubIcon'
import { links, LICENSE_CONFIRMED, licenseName } from '../../data/links'

const resources = [
  { label: 'Repositori GitHub', href: links.repo, icon: GithubIcon },
  { label: 'Dokumentasi', href: links.docs, icon: BookOpen },
  { label: 'Pelacak isu', href: links.issues, icon: Bug },
  { label: 'Panduan kontribusi', href: links.contributing, icon: GitPullRequest },
  { label: 'Berkas lisensi', href: links.license, icon: Scale },
]

export function OpenSourceSection() {
  return (
    <section id="open-source" aria-labelledby="oss-title" className="bg-ink py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            id="oss-title"
            align="left"
            dark
            eyebrow="Sumber Terbuka"
            title="Dibangun untuk diperiksa dan dikembangkan"
            description={
              LICENSE_CONFIRMED
                ? `Kios Bersama dirilis dengan lisensi ${licenseName}. Baca berkas LICENSE di repositori untuk ketentuan yang mengikat.`
                : 'Kios Bersama direncanakan berlisensi GPL. Nama lisensi yang pasti akan ditampilkan di sini setelah sesuai dengan berkas LICENSE di repositori. Ini bukan nasihat hukum.'
            }
          />
          <ul id="documentation" className="mt-8 grid gap-3 sm:grid-cols-2">
            {resources.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 text-sm font-medium text-slate-100 hover:border-orange-300"
                >
                  <Icon className="size-4 text-orange-300" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-400">Tautan di atas masih berupa placeholder sampai URL sebenarnya diatur di src/data/links.ts.</p>
        </div>

        <div className="self-start overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
          <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
            <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-slate-700" aria-hidden="true" />
            <span className="ml-2">terminal — hanya contoh</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-slate-200">
            <code>
              <span className="text-slate-500"># PLACEHOLDER: ganti dengan URL repositori yang sebenarnya</span>
              {'\n'}
              <span className="text-orange-300">$</span> git clone https://github.com/kiosbersama.git
              {'\n'}
              <span className="text-orange-300">$</span> cd your-repository
              {'\n'}
              <span className="text-slate-500"># Ikuti langkah pemasangan yang sebenarnya dari dokumentasi proyek</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
