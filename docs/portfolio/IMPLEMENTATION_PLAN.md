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
