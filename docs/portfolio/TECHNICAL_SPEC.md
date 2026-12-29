# Technical Specification — ABW Portfolio

## 1. Keputusan teknis

Gunakan SvelteKit, TypeScript, Vite, CSS, dan JSON lokal. Output berupa situs statis untuk GitHub Pages. Tidak ada database, autentikasi, CMS, atau server aplikasi saat runtime. Detail proyek dibuka dalam modal di halaman yang sama.

Gunakan `@sveltejs/adapter-static` dan prerender halaman utama. Konfigurasi mengikuti versi SvelteKit yang terpasang. Pertahankan rendering HTML dan hidrasi untuk interaksi. Dokumentasi resmi tersedia di https://svelte.dev/docs/kit/adapter-static dan https://svelte.dev/docs/kit/page-options.

## 2. Struktur target

```text
src/
  routes/
    +layout.svelte
    +layout.ts
    +page.svelte
  lib/
    components/
    sections/
    data/
      profile.json
      projects.json
      experience.json
      skills.json
    types/
    styles/
      tokens.css
      global.css
static/
  images/
  logos/
  icons/
  fonts/
docs/
.github/workflows/
```

Komponen bersama meliputi Logo, Icon, Button, Pill, ProjectCard, dan ProjectModal. Section meliputi Navigation, Introduction, About, Projects, WorkExperience, SkillsTools, Contact, dan Footer. Nama folder dapat disesuaikan selama tanggung jawab tetap jelas.

## 3. Data dan rendering

- Impor JSON saat build dan definisikan tipe TypeScript yang sesuai dengan CONTENT_SPEC.md.
- Render section dari `+page.svelte` dengan ID stabil untuk tautan hash.
- Render kartu, pengalaman, dan kelompok skills dari array. Gunakan ID stabil untuk daftar dinamis.
- Hindari akses `window`, `document`, atau observer saat prerender. Inisialisasi di browser melalui lifecycle yang sesuai dan bersihkan listener ketika komponen dilepas.
- Semua data yang masuk ke hasil build dapat diakses publik.

## 4. Tampilan

- Simpan token warna, gradient, font Outfit, spacing, radius, dan border di CSS variables sesuai DESIGN.md dan frame Penpot final.
- Gunakan CSS Grid untuk bento dan Flexbox untuk kelompok konten serta pills yang wrap.
- Gunakan SVG dari sumber yang disetujui untuk ikon dan logo. Simpan atribusi atau lisensi yang diperlukan.
- Button mendukung primary, secondary, inverse, dan ghost dengan ukuran S/M/L. `iconLeft` dan `iconRight` merupakan ikon opsional independen berukuran 16 px. Lebar mengikuti konten, dengan padding horizontal 12 px dan gap 8 px. Ghost pada aksi kartu tidak memakai padding visual tambahan. Pastikan area interaksi tetap memadai.
- Grid putih pada Introduction dan Contact memakai opacity 10%. Hindari perubahan token tanpa pemeriksaan terhadap Penpot.
- Introduction memakai `min-height: calc(100svh - var(--navigation-height))` dengan fallback `100vh`. Tinggi konten tetap dapat bertambah pada layar pendek atau saat zoom.
- Logo memiliki varian blue, white, dan ink. Varian ink untuk About Me diekspor dari Penpot ke `static/logos/abw-ink.svg`.

## 5. Interaksi dan aksesibilitas

- Navigation memakai anchor section dan penanda aktif berdasarkan posisi scroll. Gunakan `aria-current` sesuai keadaan dan penanda visual selain warna.
- `html` memakai `scrollbar-gutter: stable` untuk menjaga ruang scrollbar klasik saat modal atau menu mobile mengunci scroll. Scrollbar overlay mengikuti pengaturan sistem.
- Menu mobile memiliki tombol berlabel aksesibel, `aria-expanded`, dan `aria-controls`. Tutup saat tujuan dipilih atau Escape ditekan. Jangan tambahkan footer pada panel.
- Navigation berada di `src/lib/sections/Navigation.svelte`, memakai header sticky, tautan hash, `aria-current="location"`, indikator aktif, dan fokus keyboard. Gunakan `scroll-padding-top` sesuai tinggi navbar agar tujuan tidak tertutup.
- Urutan tautan dan section adalah Home, About, Skills, Experience, Projects, Contact. Anchor memakai navigasi browser dan SvelteKit. Penanda aktif diperbarui saat scroll, hash berubah, atau Back dan Forward digunakan.
- Tautan navbar dan Back to Top memakai `data-sveltekit-replacestate` agar perpindahan section mengganti entri riwayat saat ini. Scroll berjalan halus dan mengikuti preferensi reduced motion.
- Hover kontrol memakai transisi warna dan latar sesuai komponen dengan dukungan reduced motion. Hover navbar hanya mengubah warna teks.
- Navbar memakai satu indikator per menu yang berpindah mengikuti posisi tautan aktif. ResizeObserver memperbarui posisinya saat ukuran menu berubah.
- Attachment `reveal` memakai IntersectionObserver untuk menampilkan konten sekali. Konten awal tetap tersedia saat JavaScript belum berjalan. Fokus keyboard dan reduced motion menampilkan konten segera.
- Menu mobile memakai transisi fly Svelte. Dialog proyek tetap terbuka selama animasi penutupan agar fokus dan scroll kembali setelah animasi selesai. Reduced motion menonaktifkan animasi.
- Introduction dan About memakai tinggi minimum `100svh` dikurangi tinggi navbar, dengan fallback `100vh`.
- Introduction dan About berada di `src/lib/sections/` dengan ID `home` dan `about`. Tujuan lain memakai `projects`, `experience`, `skills`, dan `contact` saat section terkait tersedia.
- Semua tujuan navigasi kini tersedia. Prerender memakai pemeriksaan anchor bawaan SvelteKit tanpa pengecualian ID.
- Projects berada di `src/lib/sections/Projects.svelte` dengan ID `projects`. Grid memakai pola tiga dan dua kartu bergantian pada desktop, dua kolom pada tablet, serta satu kolom pada mobile.
- Kartu membuka `ProjectModal` dengan data proyek terpilih. Dialog menampilkan Overview, Features, Layout, dan Tools. Fokus kembali ke tombol pemicu ketika ditutup.
- Work Experience berada di `src/lib/sections/WorkExperience.svelte` dengan ID `experience`. Data berasal dari `experience.json`, diurutkan berdasarkan `startDate` terbaru, dan tanggal akhir null ditampilkan sebagai Present. Format tanggal bulan dan tahun konsisten saat prerender.
- Skills & Tools berada di `src/lib/sections/SkillsTools.svelte` dengan ID `skills`. Kelompok dan item berasal dari `skills.json`. Pill memakai Flexbox dengan wrap, sementara kartu memakai CSS Grid responsif.
- Contact berada di `src/lib/sections/Contact.svelte` dengan ID `contact`. Email memakai mailto. LinkedIn dan GitHub membuka profil di tab baru dengan rel noopener noreferrer. Footer memakai tautan `#home` untuk Back to Top dan tahun saat build.
- Contact memakai `min-height: calc(100svh - var(--navigation-height))` dengan fallback `100vh`. Tinggi dapat bertambah saat konten atau zoom memerlukannya.
- Modal menerima proyek yang dipilih. Gunakan elemen dialog native atau pola dialog aksesibel yang setara. Kelola fokus, Escape, penguncian scroll bila diperlukan, serta pengembalian fokus ke pemicu.
- Gunakan heading berurutan, landmark, fokus terlihat, teks alternatif, serta dukungan reduced motion.
- Tautan email memakai mailto. Tautan LinkedIn dan GitHub mengarah ke URL HTTPS profil pemilik. Back to top menuju awal halaman.

## 6. Build dan deployment

- Konfigurasi adapter-static dan prerender untuk rute utama. Build harus menghasilkan HTML dan aset statis tanpa kebutuhan server runtime.
- Repository pengguna bernama `adhityabaguswicaksono.github.io`, sehingga target utama berada di root domain. Preview pada subpath memerlukan base path dan pemeriksaan URL aset.
- Favicon ICO, SVG, PNG 32 dan 96 px serta Apple Touch Icon tersedia di `static/`. Kartu Open Graph dan Twitter memakai PNG 1200 × 630 yang disimpan di `static/`. Jalankan `node scripts/generate-social-assets.mjs` untuk membuat ulang aset.
- Halaman memuat canonical, deskripsi, metadata sosial, dan JSON-LD ProfilePage. `robots.txt` dan `sitemap.xml` menunjuk ke domain produksi.
- Route `/` dan `/id/` memiliki canonical dan metadata lokal masing-masing. Keduanya saling merujuk melalui `hreflang` dan tercantum di sitemap. Generator aset menghasilkan kartu sosial English dan Indonesia.
- Locale ditentukan dari URL melalui `src/lib/i18n/locale.ts`. Pemilih bahasa menggunakan `goto` dengan opsi `replace: true` agar hash tetap terjaga tanpa menambah entri history.
- Mode `VITE_MAINTENANCE_MODE=true` menampilkan halaman maintenance pada kedua route saat build. Hosting statis mengembalikan HTTP 200 untuk halaman tersebut. `404.html` berbahasa English menjadi fallback GitHub Pages untuk URL yang tidak ditemukan.
- Gunakan npm dengan lockfile dan versi Node yang kompatibel dengan versi SvelteKit yang dipilih. Samakan versi lokal dan CI.
- Workflow GitHub Actions menjalankan instalasi reproducible, pemeriksaan tipe, build, upload artefak, dan deployment Pages. Deployment production hanya dari branch yang disetujui.
- Pertahankan riwayat versi lama. Rollback dilakukan dengan mengembalikan commit deployment yang terverifikasi dan menjalankan ulang workflow.

## 7. Batas migrasi

Versi Next.js, React, dan Tailwind tersedia dalam riwayat Git. Kode aktif memakai SvelteKit dengan aset di `static/` dan workflow Pages di `.github/workflows/pages.yml`. Deployment production dilakukan setelah preview disetujui.
