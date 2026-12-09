/**
 * Satu tempat untuk semua URL eksternal dan penanda status peluncuran.
 * TODO(sebelum rilis): ganti setiap nilai PLACEHOLDER dengan URL yang sebenarnya.
 */
const REPO = 'https://github.com/kiosbersama' // PLACEHOLDER: ganti dengan URL repositori yang sebenarnya

export const author = {
  name: 'Sandy Andryanto',
  role: 'Pengembang',
  email: 'sandy.andryanto.official@gmail.com',
} as const

export const links = {
  repo: REPO,
  license: `${REPO}/blob/main/LICENSE`, // PLACEHOLDER: harus mengarah ke berkas LICENSE yang sebenarnya
  issues: `${REPO}/issues`, // PLACEHOLDER
  contributing: `${REPO}/blob/main/CONTRIBUTING.md`, // PLACEHOLDER
  docs: 'https://docs.example.com', // PLACEHOLDER: ganti dengan situs dokumentasi yang sebenarnya
  contact: `mailto:${author.email}`,
  cloudWaitlist: `mailto:${author.email}?subject=Daftar%20tunggu%20Kios%20Bersama%20Cloud`,
} as const

/** Ubah ke true hanya setelah berkas LICENSE di repositori sesuai dengan `licenseName`. */
export const LICENSE_CONFIRMED = false
export const licenseName = 'GNU GPL v3.0'

export const licenseBadge = LICENSE_CONFIRMED ? licenseName : 'GPL (menunggu konfirmasi)'

/** Perbarui saat layanan cloud terkelola benar-benar diluncurkan. */
export const CLOUD_STATUS: 'planned' | 'waitlist' | 'available' = 'planned'
