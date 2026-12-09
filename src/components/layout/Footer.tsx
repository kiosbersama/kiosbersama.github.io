import { author, links, licenseBadge, LICENSE_CONFIRMED } from '../../data/links'
import emblem from '../../assets/logo-emblem.webp'

const columns = [
  {
    title: 'Produk',
    items: [
      { label: 'Marketplace', href: '#products' },
      { label: 'Toko Online', href: '#products' },
      { label: 'Kasir POS', href: '#products' },
    ],
  },
  {
    title: 'Pengembang',
    items: [
      { label: 'Kode sumber', href: links.repo },
      { label: 'Dokumentasi', href: links.docs },
      { label: 'Pelacak isu', href: links.issues },
      { label: 'Kontribusi', href: links.contributing },
    ],
  },
  {
    title: 'Proyek',
    items: [
      { label: 'Arsitektur', href: '#architecture' },
      { label: 'Harga & deployment', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Kontak', href: links.contact },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <img src={emblem} alt="" width={40} height={37} loading="lazy" className="h-9 w-auto" />
            <span className="text-lg font-extrabold text-indigo-deep">
              Kios <span className="text-accent">Bersama</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Platform commerce sumber terbuka untuk marketplace, toko online, dan kasir ritel (POS), dengan opsi self-hosted dan cloud terkelola.
          </p>
          <p className="mt-5 text-sm text-muted">
            {author.role}: <span className="font-semibold text-ink">{author.name}</span>
            <br />
            <a href={`mailto:${author.email}`} className="break-all font-medium text-brand hover:underline">
              {author.email}
            </a>
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-bold text-ink">{col.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.items.map((i) => (
                <li key={i.label}>
                  <a
                    href={i.href}
                    {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-sm text-muted hover:text-brand"
                  >
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-24 pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-24 lg:px-8">
          <p>© {new Date().getFullYear()} Kios Bersama. Hak cipta dilindungi.</p>
          <p>
            Lisensi:{' '}
            {LICENSE_CONFIRMED ? (
              <a href={links.license} className="font-medium text-brand hover:underline" target="_blank" rel="noopener noreferrer">
                {licenseBadge}
              </a>
            ) : (
              <span>{licenseBadge}</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}
