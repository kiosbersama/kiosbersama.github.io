# Kios Bersama — Situs Web

Halaman landing Kios Bersama (marketplace, toko online, kasir ritel/POS) yang dibangun dengan React, Vite, TypeScript, Tailwind CSS v4, dan `lucide-react`. Sudah termasuk asisten situs (chatbot). Seluruh teks situs berbahasa Indonesia.

**Pengembang:** Sandy Andryanto — sandy.andryanto.official@gmail.com

## Kebutuhan
- Node.js 20.19+ atau 22+
- npm

## Perintah
```bash
npm install        # pasang dependensi
npm run dev        # server pengembangan
npm run build      # pemeriksaan tipe + build produksi (hasil di dist/)
npm run preview    # jalankan hasil build secara lokal
npm run lint       # ESLint
```
Deployment ke GitHub Pages dijalankan oleh `.github/workflows/deploy.yml` saat push ke `main`.

## Sebelum rilis: ganti placeholder
- **URL** (repositori, LICENSE, dokumentasi, isu, kontribusi): `src/data/links.ts`. Kontak dan daftar tunggu sudah memakai email pengembang.
- **Data pengembang**: objek `author` di `src/data/links.ts`.
- **Lisensi**: ubah `LICENSE_CONFIRMED = true` dan `licenseName` hanya setelah sesuai dengan berkas `LICENSE` di repositori.
- **Status cloud**: `CLOUD_STATUS` di `src/data/links.ts`.
- **Status fitur produk / teks**: `src/data/products.ts` (status: `Direncanakan`, `Ilustratif`, `Tersedia`).
- **Harga**: `src/components/sections/DeploymentSection.tsx`. Belum ada harga yang dipublikasikan.
- **Jawaban FAQ**: `src/data/faq.ts`.

## Chatbot
`src/components/chat/Chatbot.tsx` adalah asisten mengambang yang bisa dipakai dengan keyboard. Ia **berbasis aturan dan berjalan sepenuhnya di peramban**: mencocokkan kata kunci dengan `src/data/chatbot.ts` (memakai ulang data FAQ dan produk), sehingga jawabannya konsisten dengan halaman. Ia tidak memanggil layanan AI. Untuk menjadikannya chat AI sungguhan, ganti `findAnswer()` dengan pemanggilan ke endpoint backend Anda sendiri (jangan menaruh API key di kode frontend).

## Aturan konten
Situs mengikuti aturan integritas konten pada brief: tanpa harga, metrik, testimoni, atau klaim fitur yang dikarang (POS offline, sinkronisasi real-time, pembayaran terpisah), dan lisensi tidak dinyatakan terkonfirmasi sebelum penanda di atas diubah.
