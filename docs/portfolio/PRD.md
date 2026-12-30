# PRD Portofolio Adhitya Bagus Wicaksono

## 1. Tujuan

Membangun ulang portofolio pribadi sebagai situs satu halaman yang memperkenalkan Adhitya sebagai Front End Web Developer dan UI/UX Designer. Pengunjung dapat memahami profil, meninjau proyek dan pengalaman kerja, serta menghubungi pemilik portofolio.

## 2. Pengguna dan kebutuhan

| Pengguna | Kebutuhan |
| --- | --- |
| Recruiter dan hiring manager | Memahami peran, pengalaman, dan keahlian dengan cepat. |
| Calon kolaborator | Melihat kontribusi proyek, pendekatan desain, dan cara menghubungi pemilik. |
| Pemilik portofolio | Memperbarui konten melalui berkas data yang mudah dirawat. |

## 3. Ruang lingkup

Urutan halaman adalah Navigation, Introduction, About Me, Skills & Tools, Work Experience, Projects, Contact, dan Footer. Antarmuka dan konten tersedia dalam English dan Bahasa Indonesia. Desain Penpot dan revisi terakhir yang disetujui menjadi acuan visual.

| Bagian | Kebutuhan utama |
| --- | --- |
| Navigation | Tautan ke section, penanda aktif, menu mobile, dan pemilih bahasa EN/ID. |
| Introduction | Logo ABW, peran profesional, dan CTA menuju Projects serta Contact. |
| About Me | Ringkasan profesional yang menghubungkan pengembangan frontend, UI/UX, dan ketertarikan pada UX Research. |
| Projects | Bento grid responsif, kategori berbentuk pill, serta detail proyek melalui modal. |
| Work Experience | Riwayat kerja dalam urutan terbaru terlebih dahulu, dengan jabatan, perusahaan, periode, dan kontribusi yang tersedia. |
| Skills & Tools | Kelompok keahlian berupa teks dalam pill yang dapat berpindah baris. |
| Contact | Tautan email, LinkedIn, dan GitHub milik pemilik. |
| Footer | Logo, tahun hak cipta, dan tombol Back to top. |

Modal proyek menampilkan judul, deskripsi, fitur, teknologi, dan gambar layout jika tersedia. Header dan footer memiliki pemisah dengan konten. Modal dapat ditutup melalui tombol dan Escape, dengan fokus kembali ke pemicu.

English tersedia di `/` dan Bahasa Indonesia di `/id/`. URL menentukan bahasa tanpa pengalihan otomatis. Pemilih bahasa mempertahankan hash section dan mengganti entri history saat ini. Label aksesibel, tanggal, metadata sosial, serta halaman status mengikuti bahasa yang tersedia.

## 4. Arah visual dan responsif

- Gunakan palet dan gradien Penpot, font Outfit, serta logo ABW SVG. Introduction dan Contact memakai latar gelap, bagian konten memakai gradien ice, Navigation dan Footer memakai putih dengan garis gradien merek.
- Gunakan grid putih dengan opacity 10% pada Introduction dan Contact sesuai desain yang disetujui.
- Gunakan komponen reusable untuk tombol, ikon SVG, pill, kartu proyek, dan modal.
- Navigasi dan footer membentang hingga tepi layar. Introduction rata tengah dengan logo di atas nama dan CTA. Menu mobile terbuka tidak menampilkan footer tambahan.
- Pastikan layout terbaca pada desktop, tablet, dan mobile. Fokus keyboard terlihat dan penanda aktif tidak bergantung pada warna saja.
- Introduction dan About Me masing-masing memiliki tinggi minimum satu layar setelah dikurangi navbar. Konten dapat memperpanjang section saat diperlukan.

## 5. Konten dan sumber

Inventaris versi lama tercatat di [PREPARATION.md](PREPARATION.md) dan tersedia dalam riwayat Git. Konten aktif berada di `src/lib/data/`. Data perlu diverifikasi sebelum diterbitkan. PDF proyek menjadi referensi setelah detail dan izin publikasinya dikonfirmasi.

Konten baru direncanakan dalam `profile.json`, `projects.json`, `experience.json`, dan `skills.json`. Isi proyek yang belum diketahui tetap ditandai untuk dilengkapi. Jangan mengarang hasil, metrik, tanggal, tautan, atau kontribusi. Gunakan placeholder gambar bila diperlukan dan hindari materi rahasia perusahaan.

## 6. Batasan teknis dan cakupan

- SvelteKit dan TypeScript dengan output statis untuk GitHub Pages.
- Tidak ada database, akun pengguna, CMS, atau backend khusus.
- Konten diperbarui melalui berkas data dan dipublikasikan melalui build baru.
- Versi lama tetap tersedia selama pengembangan. Perubahan deployment dilakukan saat versi baru siap ditinjau untuk peluncuran.
- Pendidikan, sertifikasi, organisasi, filter proyek, dan dark mode tidak termasuk lingkup awal.

## 7. Kriteria penerimaan

1. Semua section tampil sesuai urutan dan desain yang disetujui pada ukuran layar yang diuji.
2. Tautan navigasi mengarah ke section yang benar dan status aktif mengikuti posisi halaman.
3. Menu mobile dapat dibuka, ditutup, dan menutup setelah tujuan dipilih.
4. Setiap kartu proyek membuka detail yang sesuai. Modal dapat digunakan dengan keyboard dan fokus kembali ke pemicu setelah ditutup.
5. Email, LinkedIn, GitHub, dan Back to top berfungsi. Aset serta font berhasil dimuat.
6. Pemeriksaan tipe dan build statis berhasil, lalu hasil preview diperiksa sebelum dipublikasikan.
7. Informasi yang dipublikasikan telah diverifikasi dan tidak memuat data rahasia.
8. Kedua URL dapat dibuka langsung dengan bahasa, atribut `lang`, canonical, dan `hreflang` yang sesuai. Pemilih bahasa dapat digunakan dengan keyboard pada desktop dan mobile.

## 8. Keputusan yang masih terbuka

- Daftar proyek final dan materi visual yang boleh dipublikasikan.
- Riwayat kerja terbaru, detail kontribusi, dan tautan kontak final.
- Pilihan aset logo final serta nilai token dari desain Penpot terakhir.

## 9. Referensi

- Desain Penpot dan dokumen desain yang telah disetujui.
- Situs lama di https://adhityabaguswicaksono.github.io/.
- Repo lama di https://github.com/adhityabaguswicaksono/adhityabaguswicaksono.github.io.
