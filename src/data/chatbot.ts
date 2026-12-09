import { faqItems } from './faq'
import { products } from './products'
import { author, links } from './links'

export interface KnowledgeEntry {
  id: string
  keywords: string[]
  answer: string
  action?: { label: string; href: string }
}

export const greeting =
  'Halo! Saya asisten situs Kios Bersama. Saya menjawab berdasarkan isi halaman ini. Saya asisten otomatis, bukan orang sungguhan dan bukan model AI langsung. Ada yang ingin Anda ketahui?'

export const fallback =
  'Maaf, saya belum punya jawaban yang tepat untuk itu dari isi halaman ini. Coba pilih salah satu topik di bawah, atau hubungi kami lewat email.'

export const suggestions = [
  'Apa itu Kios Bersama?',
  'Produk mana yang cocok?',
  'Bisa self-hosted?',
  'Apakah POS bisa offline?',
  'Apakah cloud sudah tersedia?',
]

const faqEntries: KnowledgeEntry[] = faqItems.map((f) => ({
  id: `faq-${f.id}`,
  keywords: [...f.keywords, ...f.question.toLowerCase().replace(/[?]/g, '').split(' ')].filter((w) => w.length > 3),
  answer: f.answer,
  action: { label: 'Lihat FAQ', href: '#faq' },
}))

const productEntries: KnowledgeEntry[] = products.map((p) => ({
  id: `product-${p.id}`,
  keywords: [p.id, p.shortName.toLowerCase(), ...p.name.toLowerCase().split(' ').filter((w) => w.length > 3)],
  answer: `${p.name}: ${p.summary} Cocok untuk: ${p.audience} Status: ${p.status}.${p.note ? ' ' + p.note : ''}`,
  action: { label: `Lihat ${p.shortName}`, href: '#products' },
}))

const extraEntries: KnowledgeEntry[] = [
  {
    id: 'which',
    keywords: ['mana', 'cocok', 'pilih', 'rekomendasi', 'mulai', 'sebaiknya', 'which', 'fit'],
    answer:
      'Pegangan sederhananya: pilih Marketplace jika Anda menaungi banyak penjual, Toko Online jika Anda satu pedagang yang menjual langsung ke pelanggan, dan Kasir POS jika Anda punya toko fisik. Ketiganya dirancang untuk berbagi data seiring waktu, sehingga Anda tidak terkunci pada satu produk saja.',
    action: { label: 'Bandingkan produk', href: '#products' },
  },
  {
    id: 'docs',
    keywords: ['dokumentasi', 'docs', 'panduan', 'tutorial', 'kontribusi', 'berkontribusi', 'isu', 'bug', 'laporan'],
    answer:
      'Tautan dokumentasi, panduan kontribusi, dan pelacak isu ada di bagian Sumber Terbuka. Tautan tersebut masih berupa placeholder sampai URL yang sebenarnya diatur.',
    action: { label: 'Bagian Sumber Terbuka', href: '#open-source' },
  },
  {
    id: 'price',
    keywords: ['harga', 'biaya', 'berapa', 'langganan', 'gratis', 'uji', 'coba', 'trial', 'price'],
    answer:
      'Perangkat lunaknya direncanakan gratis untuk dipasang sendiri (Anda menanggung biaya infrastrukturnya). Harga cloud terkelola belum diumumkan, dan belum ada masa uji coba maupun batas paket yang dipublikasikan.',
    action: { label: 'Lihat harga', href: '#pricing' },
  },
  {
    id: 'contact',
    keywords: ['kontak', 'hubungi', 'email', 'surel', 'dukungan', 'bantuan', 'enterprise', 'pengembang', 'developer', 'author', 'penulis', 'sandy'],
    answer: `Pengembang situs ini adalah ${author.name}. Anda dapat menghubunginya lewat email di ${author.email}. Komitmen dukungan belum dipublikasikan.`,
    action: { label: 'Kirim email', href: links.contact },
  },
  {
    id: 'hello',
    keywords: ['halo', 'hai', 'hi', 'hello', 'selamat', 'terima', 'kasih', 'makasih', 'thanks'],
    answer: 'Halo! Silakan tanya seputar produk, self-hosted, lisensi, atau ketersediaan cloud.',
  },
]

export const knowledgeBase: KnowledgeEntry[] = [...extraEntries, ...productEntries, ...faqEntries]

const STOP = new Set(['yang', 'dan', 'untuk', 'dapat', 'bisa', 'dengan', 'apa', 'ini', 'itu', 'atau', 'ada', 'saya', 'kami', 'kios', 'bersama', 'the', 'and', 'for', 'can', 'does', 'what'])

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/(nya|kah|lah)$/, ''))
    .filter((t) => t.length > 1 && !STOP.has(t))
}

/** Pencocok kata kunci sederhana. Mengembalikan entri terbaik, atau null jika tidak ada yang cukup cocok. */
export function findAnswer(query: string): KnowledgeEntry | null {
  const lowered = query.toLowerCase()
  const tokens = new Set(tokenize(query))
  let best: { entry: KnowledgeEntry; score: number } | null = null

  for (const entry of knowledgeBase) {
    let score = 0
    for (const kw of entry.keywords) {
      if (kw.includes(' ')) {
        if (lowered.includes(kw)) score += 2
      } else if (tokens.has(kw)) {
        score += 1
      }
    }
    if (score > 0 && (!best || score > best.score)) best = { entry, score }
  }
  return best && best.score >= 1 ? best.entry : null
}
