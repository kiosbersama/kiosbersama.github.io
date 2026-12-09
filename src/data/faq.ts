import { LICENSE_CONFIRMED, licenseName } from './links'

export interface FaqItem {
  id: string
  question: string
  answer: string
  keywords: string[]
}

const licenseLine = LICENSE_CONFIRMED
  ? `Proyek ini dirilis dengan lisensi ${licenseName}.`
  : 'Proyek ini direncanakan berlisensi GPL. Nama lisensi yang pasti akan ditampilkan di sini setelah sesuai dengan berkas LICENSE di repositori.'

export const faqItems: FaqItem[] = [
  {
    id: 'what',
    question: 'Apa itu Kios Bersama?',
    answer:
      'Kios Bersama adalah platform commerce sumber terbuka yang sedang direncanakan, yang menyatukan marketplace multi-penjual, toko online mandiri, dan kasir ritel (POS) dalam satu arah produk.',
    keywords: ['apa', 'kios bersama', 'tentang', 'platform', 'ikhtisar', 'what', 'about'],
  },
  {
    id: 'difference',
    question: 'Apa perbedaan Marketplace, Toko Online, dan POS?',
    answer:
      'Marketplace untuk pengelola yang menaungi banyak penjual (ritel dan grosir). Toko Online adalah etalase bermerek milik satu pedagang yang menjual langsung ke pelanggan. Kasir POS adalah kasir berbasis peramban untuk toko fisik.',
    keywords: ['beda', 'perbedaan', 'marketplace', 'toko', 'pos', 'kasir', 'bandingkan', 'pilih', 'b2b', 'b2c', 'grosir', 'ritel'],
  },
  {
    id: 'self-host',
    question: 'Bisakah saya memasang Kios Bersama di server sendiri (self-hosted)?',
    answer:
      'Self-hosted adalah salah satu opsi utama: Anda menjalankan perangkat lunak di infrastruktur sendiri dan mengurus server, pencadangan, serta pembaruan. Biaya hosting dan operasional terpisah dari perangkat lunaknya.',
    keywords: ['self-hosted', 'self', 'hosted', 'host', 'server', 'vps', 'pasang', 'instal', 'install', 'deploy', 'docker', 'sendiri', 'hosting'],
  },
  {
    id: 'open-source',
    question: 'Apakah Kios Bersama bersifat sumber terbuka?',
    answer: `Itulah tujuannya. ${licenseLine} Selalu baca berkas LICENSE di repositori untuk ketentuan yang mengikat.`,
    keywords: ['terbuka', 'sumber', 'open', 'source', 'opensource', 'github', 'kode', 'repositori', 'repo', 'gratis'],
  },
  {
    id: 'gpl',
    question: 'Apa yang diperbolehkan dan diwajibkan oleh lisensi GPL?',
    answer:
      'Secara umum, lisensi GPL memperbolehkan Anda menggunakan, mempelajari, mengubah, dan membagikan perangkat lunak, serta mewajibkan versi yang didistribusikan tetap berlisensi sama dengan kode sumber tersedia. Ini bukan nasihat hukum, dan rinciannya bergantung pada cara Anda menggunakan atau mendistribusikannya, jadi bacalah teks lisensinya.',
    keywords: ['gpl', 'lisensi', 'license', 'hukum', 'boleh', 'wajib', 'copyleft', 'gnu'],
  },
  {
    id: 'migrate',
    question: 'Bisakah saya bermigrasi dari OpenCart atau WooCommerce?',
    answer:
      'Migrasi bergantung pada alat impor yang tersedia dan struktur data platform asal Anda. Belum ada alat migrasi yang dijanjikan di halaman ini.',
    keywords: ['migrasi', 'pindah', 'opencart', 'woocommerce', 'impor', 'import', 'migrate'],
  },
  {
    id: 'offline',
    question: 'Apakah POS dapat berjalan secara offline?',
    answer:
      'Dukungan POS offline tidak diklaim. Fitur ini baru akan dinyatakan tersedia setelah diimplementasikan dan diuji.',
    keywords: ['offline', 'internet', 'koneksi', 'jaringan', 'pos', 'kasir'],
  },
  {
    id: 'sync',
    question: 'Apakah stok dan pesanan disinkronkan antar saluran?',
    answer:
      'Berbagi katalog, pesanan, dan stok antar saluran adalah arsitektur yang dituju. Perilaku sinkronisasi yang pasti, termasuk waktunya, akan didokumentasikan sesuai dengan yang benar-benar dibangun. Sinkronisasi real-time instan tidak dijamin.',
    keywords: ['sinkron', 'sinkronisasi', 'stok', 'inventaris', 'persediaan', 'pesanan', 'real-time', 'realtime', 'terpadu', 'sync'],
  },
  {
    id: 'cloud',
    question: 'Apakah hosting cloud terkelola sudah tersedia?',
    answer:
      'Cloud terkelola masih berupa rencana dan belum diluncurkan, sehingga belum ada harga, masa uji coba, atau batas paket yang dipublikasikan. Gunakan tautan daftar tunggu di bagian harga untuk meminta kabar terbaru.',
    keywords: ['cloud', 'terkelola', 'saas', 'uji', 'coba', 'trial', 'tunggu', 'harga', 'biaya', 'paket', 'langganan'],
  },
]
