export type FeatureStatus = 'Direncanakan' | 'Ilustratif' | 'Tersedia'
export type ProductId = 'marketplace' | 'storefront' | 'pos'

export interface Product {
  id: ProductId
  name: string
  shortName: string
  audience: string
  summary: string
  useCases: string[]
  capabilities: string[]
  cta: string
  status: FeatureStatus
  note?: string
}

export const products: Product[] = [
  {
    id: 'marketplace',
    name: 'Marketplace B2B & B2C',
    shortName: 'Marketplace',
    audience: 'Pengelola yang ingin banyak penjual berjualan di satu platform bersama.',
    summary:
      'Pengalaman marketplace multi-penjual untuk pembeli ritel dan grosir, lengkap dengan pengelolaan penjual dan pesanan.',
    useCases: [
      'Marketplace multi-penjual untuk wilayah atau ceruk tertentu',
      'Katalog grosir dan ritel dalam satu tempat',
      'Komunitas dagang yang mempertemukan pemasok dan pembeli',
    ],
    capabilities: [
      'Katalog multi-penjual dan manajemen penjual',
      'Tampilan produk ritel dan grosir',
      'Harga bertingkat berdasarkan jumlah pembelian',
      'Manajemen pesanan dan komisi',
      'Integrasi penyedia pembayaran, sesuai dukungan yang tersedia',
    ],
    cta: 'Jelajahi Marketplace',
    status: 'Direncanakan',
    note: 'Pembayaran terpisah dan pencairan otomatis ke penjual bergantung pada penyedia pembayaran yang dipilih, sehingga belum dijanjikan di sini.',
  },
  {
    id: 'storefront',
    name: 'Toko Online B2C Mandiri',
    shortName: 'Toko Online',
    audience: 'Pedagang dan merek yang menjual langsung kepada pelanggannya sendiri.',
    summary:
      'Etalase bermerek tanpa persaingan marketplace, dengan pengelolaan produk, promosi, keranjang, dan checkout.',
    useCases: [
      'Toko langsung ke konsumen milik merek sendiri',
      'Pedagang yang ingin keluar dari ketergantungan pada marketplace',
      'Usaha lokal yang menambah saluran penjualan online',
    ],
    capabilities: [
      'Etalase bermerek dan kustomisasi tema',
      'Manajemen produk dan kategori',
      'Alur promosi dan diskon',
      'Keranjang belanja dan checkout',
      'Struktur halaman ramah SEO',
    ],
    cta: 'Jelajahi Toko Online',
    status: 'Direncanakan',
  },
  {
    id: 'pos',
    name: 'Kasir Ritel (Point of Sale)',
    shortName: 'Kasir POS',
    audience: 'Toko fisik yang membutuhkan kasir berbasis peramban.',
    summary:
      'Kasir berbasis peramban untuk toko fisik, dengan pencarian produk yang cepat, masukan pemindai barcode, dan alur stok.',
    useCases: [
      'Kasir untuk satu toko',
      'Toko ritel yang juga berjualan online',
      'Toko yang mencatat penjualan dan stok di satu tempat',
    ],
    capabilities: [
      'Pencarian produk yang cepat',
      'Masukan dari pemindai barcode',
      'Keranjang dan checkout',
      'Alur struk',
      'Manajemen penjualan dan stok',
      'Dukungan multi-cabang, jika tersedia',
    ],
    cta: 'Jelajahi Kasir POS',
    status: 'Direncanakan',
    note: 'Mode offline dan sinkronisasi multi-cabang secara real-time tidak diklaim sebelum diimplementasikan dan diverifikasi.',
  },
]
