# Implementation Plan — ABW Portfolio

## 1. Sasaran

Migrasikan portofolio lama ke SvelteKit secara bertahap. PRD.md menjadi acuan ruang lingkup. CONTENT_SPEC.md mengatur konten dan TECHNICAL_SPEC.md mengatur implementasi. Gunakan desain Penpot terakhir untuk pemeriksaan visual.

## 2. Tahapan

| Tahap | Pekerjaan | Kriteria selesai |
| --- | --- | --- |
| 1. Persiapan | Periksa status Git, simpan referensi commit lama, buat branch pengembangan. Inventarisasi data dan aset lama. | Branch terpisah tersedia dan versi production tetap berjalan. |
| 2. Setup | Siapkan SvelteKit, TypeScript, npm, adapter-static, dan prerender di branch baru. | Halaman awal dapat dijalankan lokal dan build statis berhasil. |
| 3. Konten | Buat tipe dan empat berkas JSON. Migrasikan konten yang disetujui, cek aset dan URL. | Data valid, konten belum terverifikasi ditandai, tidak ada data rahasia. |
| 4. Foundations | Terapkan token warna, gradient, Outfit, spacing, radius, border, dan gaya global sesuai frame Penpot dan DESIGN.md. | Token konsisten dan tampilan dasar diperiksa. |
| 5. Komponen | Buat Logo, Icon, Button, Pill, ProjectCard, dan ProjectModal beserta state. | Varian dapat digunakan ulang dan interaksi keyboard berfungsi. |
| 6. Section awal | Susun Navigation, Introduction, dan About Me. | Urutan, navigasi aktif, menu mobile, dan grid sesuai desain. |
| 7. Section konten | Susun Skills & Tools, Work Experience, serta Projects dari JSON. | Bento responsif, modal menampilkan proyek yang benar, dan pills berpindah baris. |
| 8. Section akhir | Susun Contact dan Footer. | Email, LinkedIn, dan Back to top berfungsi. |
| 9. Verifikasi | Jalankan pemeriksaan tipe, build, dan skenario TEST_PLAN.md. Perbaiki temuan lalu ulangi tes terkait. | Tidak ada kegagalan kritis dan preview disetujui. |
| 10. Rilis | Siapkan workflow Pages, periksa artefak, merge setelah persetujuan, lalu verifikasi URL production. | Situs baru tampil pada URL lama dan rencana rollback tersedia. |

### Status pengerjaan

- Tahap 5 memiliki komponen reusable dan pratinjau development sesuai [UI_COMPONENTS.md](UI_COMPONENTS.md).
- Tahap 6 sudah diimplementasikan untuk Navigation, Introduction, dan About Me. Navigation mencakup menu mobile, state hover dan pressed, indikator aktif, serta dukungan keyboard.
- Introduction dan About Me masing-masing memiliki tinggi minimum satu viewport bersama navbar. About Me memakai data profil dan logo ink dari Penpot.
- Contact dan Footer sudah diimplementasikan pada tahap 8. Seluruh tujuan navigasi tersedia, termasuk `#contact` dan Back to Top.
- Projects pada tahap 7 sudah diimplementasikan dengan 10 kartu dari JSON, grid responsif, dan modal detail.
- Work Experience sudah diimplementasikan dengan riwayat terbaru terlebih dahulu, periode, jenis kerja, jabatan, perusahaan, dan kontribusi.
- Skills & Tools sudah diimplementasikan dari skills.json dengan kartu kelompok dan pill responsif. Tahap 7 selesai pada tingkat implementasi.
- Build statis berhasil hingga Skills & Tools. Review browser, keyboard, dan verifikasi visual akhir tetap tercakup dalam tahap 9.

## 3. Strategi migrasi

- Gunakan branch pengembangan `feature/portfolio-redesign`. Periksa perubahan yang belum disimpan sebelum memulai.
- Pertahankan commit versi lama sebagai titik pemulihan. Jangan menghapus riwayat Git.
- Migrasikan aset yang dipakai saja. Simpan lisensi ikon dan font yang diperlukan.
- Workflow lama memicu deployment dari main. Ganti workflow tersebut dengan workflow SvelteKit saat migrasi siap dirilis, dan pastikan hanya satu workflow menerbitkan Pages.
- Gunakan preview lokal selama pengembangan. Jika preview memakai repository terpisah, sesuaikan base path dan cek aset.

## 4. Pemeriksaan setiap tahap

1. Jalankan pemeriksaan tipe dan build yang tersedia.
2. Bandingkan section dengan Penpot pada desktop dan mobile.
3. Periksa keyboard serta state interaksi yang berubah.
4. Catat temuan dan perbaiki sebelum melanjutkan ke tahap yang bergantung padanya.

## 5. Gerbang rilis

- Konten dan izin aset sudah diverifikasi.
- Skenario kritis pada TEST_PLAN.md lulus.
- Build statis dan preview berhasil.
- Commit versi lama dan cara rollback tercatat.
- Setelah deployment, periksa URL utama, aset, navigasi, modal, dan kontak. Jika gagal, kembalikan commit rilis yang bermasalah melalui revert dan jalankan workflow versi stabil.

## Multilingual EN / ID

Implementasi dan verifikasi lokal selesai. Publikasi menunggu persetujuan konten dan hasil GitHub Actions setelah perubahan dikirim.

1. Konten EN dan ID berada di `src/lib/data/en/` dan `src/lib/data/id/` dengan struktur yang sama. `src/lib/i18n/content.ts` memilih konten berdasarkan locale. Teks UI bertipe berada di `messages.ts`.
2. Route `/` dan `/id/` diprerender dengan komponen halaman bersama. URL menentukan locale. Atribut `lang` mengikuti route saat prerender dan navigasi client.
3. Pemilih bahasa mempertahankan hash section dan memakai `goto(..., { replace: true })`. Menu mobile ditutup setelah pilihan berubah dan fokus keyboard dikembalikan ke kontrol navigasi.
4. Metadata, canonical, Open Graph, Twitter Card, JSON-LD, dan sitemap mengikuti locale. Maintenance build-time tersedia untuk kedua bahasa. Fallback `404.html` menggunakan English.
5. Jalankan `npm run check`, `npm run build`, dan `npm run test:e2e` sebelum rilis. Rincian skenario ada di TEST_PLAN.md.

## Catatan implementasi lainnya

### Stabilitas lebar halaman

- Selesai pada commit `30228f9`. CSS `scrollbar-gutter: stable` diterapkan pada `html` untuk mempertahankan ruang scrollbar klasik saat modal proyek atau menu mobile mengunci scroll melalui `body.style.overflow`.
- Skenario regresi F11 dan F12 di TEST_PLAN.md mencakup posisi navbar, dialog, menu, serta scrollbar klasik dan overlay sebelum dan sesudah scroll dikunci.
- Rujukan [MDN tentang scrollbar-gutter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter).

### Halaman maintenance dan error

- Desain maintenance, 404, dan error umum tersedia pada halaman Penpot **11 Maintenance & Error** untuk desktop, tablet, dan mobile.
- Error umum memakai judul “Something went wrong.”, ikon peringatan, dan tombol Back to home. Lebar judul desktop dan tablet diselaraskan agar tidak bertumpuk dengan deskripsi. Ukuran judul mobile 32 px.
- `StatusPage` menangani tampilan bersama. GitHub Pages melayani 404 statis, sementara mode maintenance diaktifkan melalui build dan tetap mengembalikan HTTP 200. Error runtime SvelteKit menggunakan halaman error umum jika tersedia.

### Konten proyek

- Kumpulkan ringkasan, peran, masalah yang ditangani, kontribusi, teknologi, fitur, dan gambar layout untuk setiap proyek.
- Verifikasi izin publikasi gambar dan tautan. Tandai informasi yang belum tersedia untuk dilengkapi pemilik.
- Susun konten ke `src/lib/data/en/projects.json` dan `src/lib/data/id/projects.json` setelah materi ditinjau.

### Pengujian Playwright

- Playwright tersedia dengan proyek Chromium desktop dan emulasi Pixel 7.
- Skenario mencakup navigasi, menu mobile, modal proyek, Back to Top, animasi, reduced motion, dan kestabilan lebar halaman.
- Workflow Playwright berjalan saat push ke `main`, pull request menuju `main`, atau dipicu manual dari branch mana pun. Lihat TEST_PLAN.md untuk cara menjalankan dan membaca laporan.

### Tombol GitHub di Contact

- Selesai. Tombol GitHub mengarah ke profil pemilik yang terverifikasi.
- Desain Contact di Penpot untuk desktop, tablet, dan mobile telah diperbarui dan disetujui. State hover, focus, dan pressed tersedia.
- Tombol telah diterapkan di kode dan dokumentasi diperbarui. Pemeriksaan tautan tercatat pada F13 dan V16 di TEST_PLAN.md.
