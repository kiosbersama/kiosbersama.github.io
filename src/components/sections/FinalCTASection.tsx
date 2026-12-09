import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/GithubIcon'
import { links } from '../../data/links'

export function FinalCTASection() {
  return (
    <section aria-labelledby="cta-title" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-indigo-deep px-6 py-14 text-center text-white sm:px-12">
        <h2 id="cta-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Marketplace, toko online, dan kasir ritel dalam satu arah
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
          Jelajahi platformnya, atau baca kode sumbernya dan tentukan kecocokannya dengan bisnis Anda.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="#products" variant="accent" size="lg">
            Jelajahi Platform <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
          <Button href={links.repo} variant="light" size="lg">
            <GithubIcon className="size-5" /> Lihat di GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}
