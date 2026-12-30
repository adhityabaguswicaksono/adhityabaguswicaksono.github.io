---
version: alpha
name: ABW Portfolio
description: Swiss Blue Editorial for Adhitya Bagus Wicaksono's front end and UI/UX portfolio.
colors:
  primary: "#1463E8"
  on-primary: "#FFFFFF"
  secondary: "#40B3FF"
  ink: "#0B2C3D"
  surface: "#FFFFFF"
  surface-ice: "#DFF6FF"
  muted: "#496273"
  border: "#B8CBD5"
  action-hover: "#1053C4"
  action-active: "#0D43A3"
  input-border: "#647D8B"
  error: "#B42318"
  success: "#176B43"
typography:
  display:
    fontFamily: Outfit
    fontSize: 4rem
    fontWeight: 700
  section:
    fontFamily: Outfit
    fontSize: 3rem
    fontWeight: 700
  project:
    fontFamily: Outfit
    fontSize: 1.25rem
    fontWeight: 600
  subheading:
    fontFamily: Outfit
    fontSize: 1.5rem
    fontWeight: 500
  body:
    fontFamily: Outfit
    fontSize: 1rem
    fontWeight: 400
  label:
    fontFamily: Outfit
    fontSize: 1rem
    fontWeight: 600
  caption:
    fontFamily: Outfit
    fontSize: 0.875rem
    fontWeight: 500

rounded:
  none: 0px
  sm: 4px
  control: 8px
  panel: 12px
  card: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section: 64px
  gutter: 24px

motion:
  state-change:
    duration: 160ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 48px
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-primary}"
  button-primary-active:
    backgroundColor: "{colors.action-active}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 48px
    padding: 12px
  project-entry:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.project}"
    rounded: "{rounded.card}"
---

# ABW Portfolio

## Overview

Swiss Blue Editorial adalah arah visual portofolio profesional Adhitya Bagus Wicaksono. Gunakan tipografi besar, bidang warna tegas, alignment editorial, dan ruang kosong yang terukur. Referensi Opening memberi arah pada skala huruf serta suasana biru. Logo ABW asli menjadi tanda pengenal. Pengunjung utama adalah recruiter, calon klien, dan sesama desainer atau developer.

Halaman harus memperlihatkan hubungan antara desain UI/UX dan implementasi front end melalui karya yang nyata. Bahasa antarmuka awal adalah Inggris. Dokumen ini mengatur tampilan dan perilaku visual, sementara PRD menyimpan kebutuhan produk.

### Visual direction

- Hero memakai gradien gelap dengan logo ABW putih di atas nama. Nama, peran, ringkasan, dan CTA rata tengah.
- Navigasi dan Footer memakai permukaan putih. About Me dan bagian konten memakai gradien ice sesuai frame Penpot.
- Garis editorial menandai batas konten atau konstruksi logo. Introduction dan Contact menggunakan grid putih dengan opacity 10% sesuai Penpot.
- Gunakan SVG logo asli yang disetujui dari aset ABW. Jangan mengetik ulang logo dengan Outfit atau mengubah bentuk, kemiringan, dan jarak hurufnya.
- Prioritas visual awal adalah identitas, lalu bukti karya, lalu informasi pendukung. Komposisi harus tetap masuk akal tanpa animasi.

## Colors

Gunakan navy #0B2C3D, blue #1463E8, sky #40B3FF, ice #DFF6FF, dan putih. Token muted, border, action-hover, action-active, input-border, error, dan success di atas digunakan untuk teks pendukung serta state yang memerlukannya.

Introduction dan Contact memakai gradien gelap dengan stop #0B2C3D, #174D75, dan #345C75 serta grid putih 10%. About Me, Projects, Work Experience, dan Skills & Tools memakai gradien ice #A4D5F7, #B5E3FB, dan #DFF6FF. Navigation dan Footer putih dengan garis gradien merek setinggi 2 px.

Gunakan SVG logo ABW asli. Pertahankan proporsi dan gunakan varian putih pada latar gelap. Periksa kontras teks dan kontrol pada latarnya.

## Typography

Outfit digunakan untuk seluruh teks antarmuka dengan fallback system-ui dan sans-serif serta font-display swap. Muat weight 400, 500, 600, dan 700.

- Introduction memakai nama 64 px / 700 pada desktop dan 40 px / 700 pada mobile. Peran 24 px / 500 pada desktop dan 20 px / 500 pada mobile. Ringkasan 20 px pada desktop dan 16 px pada mobile.
- Heading About Me memakai 48 px / 600 pada desktop dan 40 px / 600 pada mobile.
- Heading Projects, Work Experience, dan Skills & Tools memakai 48 px / 700 pada desktop dan 36 px / 700 pada mobile.
- Contact memakai 56 px / 700 pada desktop dan 40 px / 700 pada mobile.
- Judul kartu Projects memakai 20 px / 600, metadata 12 px / 600, dan pill 14 px / 500. Judul modal contoh BreezeX memakai 30 px / 700 dengan isi 16 px. Pastikan teks tetap terbaca pada zoom 200%.

## Layout

Frame referensi desktop 1440 px, tablet 768 px, dan mobile 430 px. Foundations mencatat grid desktop 12 kolom, margin 64 px, gutter 24 px. Tablet memakai 8 kolom, margin 32 px, gutter 16 px. Mobile memakai 4 kolom, margin 20 px, gutter 16 px. Periksa juga lebar 360 dan 390 px.

### Navigation and Introduction

Navigation putih setinggi 80 px pada desktop, 72 px pada tablet, dan 64 px pada mobile. Logo di kiri dan tautan Home, About, Skills, Experience, Projects, Contact di kanan pada desktop. Mobile memakai menu yang dapat dibuka dan ditutup. Hover dan pressed mengubah warna teks dengan transisi halus tanpa kotak latar.

Menu mobile tampil dan menutup dengan fade serta pergeseran vertikal ringan selama 200 ms. Modal proyek memakai fade dan scale ringan selama 200 ms saat dibuka dan 160 ms saat ditutup. Hormati reduced motion.

Introduction berisi logo putih di atas nama, peran, ringkasan, dan CTA yang rata tengah. Gunakan grid putih 10% pada latar gradien gelap. CTA View Projects dan Contact Me menuju section terkait.

Introduction dan navbar mengisi minimal satu layar. Tinggi minimum Introduction adalah tinggi viewport dikurangi tinggi navbar. Konten boleh memperpanjang section pada layar pendek atau saat teks diperbesar. Gunakan `100svh` dengan fallback `100vh`. Ukuran grid Introduction mengikuti frame pada tiap breakpoint, yaitu 48 px desktop, 32 px tablet, dan 24 px mobile.

### About Me

Pada desktop, logo dan heading berada di kiri, ringkasan profesional di kanan. Ikuti susunan tablet dan mobile pada frame terkait. Gunakan latar gradien ice.

About Me dan navbar memenuhi minimal satu viewport. Pusatkan konten secara vertikal dan izinkan section bertambah tinggi pada layar pendek. Ringkasan mencantumkan Figma dan Penpot.

Gunakan logo navy 100 px dan jarak 12 px ke heading. Paragraf pertama memakai 24 px / 600 pada desktop dan 20 px / 600 pada tablet dan mobile. Paragraf berikutnya memakai 20 px desktop, 18 px tablet, dan 16 px mobile, dengan jarak 20 px. Pada tablet dan mobile, heading berada di atas paragraf dengan jarak 32 px.

### Projects

Gunakan bento responsif sesuai frame. Desktop memuat kartu dengan lebar bervariasi, tablet menyesuaikan ruang, dan mobile menyusun kartu vertikal. Kartu memiliki area cover berwarna, judul, pill kategori, dan aksi View project. Modal menampilkan proyek yang dipilih.

Pola desktop mengikuti urutan tiga, dua, tiga, dan dua kartu untuk 10 proyek. Tablet memakai dua kolom dan mobile satu kolom, dengan jarak antarkartu 24 px. Heading memakai logo ink dan judul Projects.

### Work Experience and Skills

Work Experience menampilkan riwayat terbaru terlebih dahulu dalam kartu. Skills & Tools memakai kelompok kartu dengan pill yang membungkus sesuai ruang. Nama kelompok mengikuti CONTENT_SPEC.md dan frame Penpot.

Skills & Tools memakai tiga kolom desktop, dua kolom tablet, dan satu kolom mobile. Kelompok terakhir membentang dua kolom pada tablet. Jarak kartu 24 px pada desktop dan tablet serta 16 px pada mobile. Kartu memakai padding 20 px, radius 16 px, judul 22 px / 600, dan pill 16 px / 500 dengan padding horizontal 12 px.

Pada desktop, periode dan jenis kerja berada di kolom kiri selebar 180 px, dengan jarak 16 px ke kartu. Pada tablet dan mobile, periode berada di atas kartu dengan jarak 12 px. Jarak antarriwayat tetap 24 px. Kartu memakai padding 24 px, radius 16 px, judul jabatan 24 px / 700, nama perusahaan 18 px / 500 berwarna blue, dan kontribusi 16 px.

### Contact and Footer

Contact rata tengah dengan logo, heading, ringkasan, Email, LinkedIn, dan GitHub pada latar gelap. Footer putih memuat logo, tahun, dan Back to Top dengan garis gradien merek.

Contact memakai tombol inverse setinggi 48 px dengan ikon kiri 16 px dan lebar mengikuti konten. Tombol sejajar pada desktop dan tablet, lalu tersusun vertikal pada mobile dengan gap 12 px. Hover memakai latar putih 15%, focus memakai outline putih 2 px dengan offset 2 px, dan pressed memakai latar putih 25%. Jarak antarelemen utama 24 px. Footer menempatkan logo di kiri, tahun di tengah, dan Back to Top di kanan pada desktop dan tablet. Pada mobile ketiganya rata tengah secara vertikal.

Contact memiliki tinggi minimum satu viewport setelah dikurangi tinggi navbar sticky. Logo, heading, ringkasan, dan tombol berada di tengah bidang. Grid putih 10% memakai ukuran 48 px. Ringkasan mencakup peluang Front End Web Developer, UI/UX Designer, dan kolaborasi UX Research.

## Elevation & Depth

Gunakan permukaan dan batas sesuai frame Penpot. Kartu Projects dan Skills memakai sudut membulat. Radius kartu utama 16 px, dengan radius elemen internal sesuai komponen. Pill kategori dan skill menggunakan bentuk kapsul. Gunakan bayangan hanya bila terlihat pada komponen acuan.

## Motion & Micro-interaction

Gunakan transisi state sekitar 160 ms untuk hover, fokus visual, dan menu bila dibutuhkan. Motion membantu menunjukkan perubahan state. Tidak ada animasi mengambang, pulse berulang, atau konten yang disembunyikan sampai animasi selesai. Hormati prefers-reduced-motion.

## Voice & Content Strategy

Gunakan bahasa Inggris yang ringkas dan konkret. Jelaskan masalah, kontribusi, dan hasil yang tersedia. Hindari klaim promosi tanpa bukti. Gunakan View Projects, Contact Me, View project, Close, dan Back to Top sesuai tujuan. Data sementara harus ditandai sebagai contoh pada sumber dan diganti sebelum rilis.

## Components

### Buttons and links

Primary memakai blue dan teks putih. Secondary pada bidang terang memakai outline navy. Pada navy gunakan varian inverse dengan outline putih. Tinggi tombol 48 px, teks dan ikon terpusat. Hover dan active harus terlihat, dengan focus-visible berupa outline 2 px dan offset 2 px. Tautan teks memiliki indikator yang jelas.

Button mengikuti lebar konten dengan padding horizontal 12 px. Ikon kiri dan kanan dapat diaktifkan secara independen, masing-masing 16 px dengan jarak 8 px dari teks. Aksi proyek memakai ghost dengan Arrow Right di kanan.

### Navigation

Gunakan anchor untuk tujuan halaman dan button untuk membuka menu. Menu mobile memiliki nama aksesibel dan aria-expanded. Tutup saat tautan dipilih atau Escape ditekan. Kembalikan fokus ke tombol pemicu ketika Escape digunakan.

Navbar bersifat sticky. Tautan memiliki state default, hover, pressed saat diklik, focus-visible, dan aktif berdasarkan posisi section. State aktif memakai garis 24 × 3 px serta teks semibold. Menu mobile terbuka memenuhi ruang di bawah navbar dengan logo ABW transparan di bagian bawah bila tinggi layar memadai.

Garis aktif berpindah secara halus ke tautan section aktif selama 250 ms pada navbar desktop dan menu mobile. Reduced motion menonaktifkan transisi.

Introduction menampilkan logo, nama, peran, ringkasan, dan tombol secara bertahap. About, Skills, Experience, Projects, Contact, dan Footer muncul saat memasuki viewport. Animasi berlangsung 500 ms dengan jeda kartu hingga 140 ms. Kartu proyek terangkat ringan saat hover. Preferensi reduced motion dihormati.

Animasi scroll dimulai ketika bagian atas elemen melewati garis 90% tinggi viewport dari atas. Navbar muncul dengan fade dan pergeseran vertikal ringan selama 350 ms saat halaman dibuka.

Footer muncul saat memasuki viewport agar animasi tetap terpicu di akhir halaman.

### Project entry

Kartu memuat cover berwarna dengan nama dan indeks proyek, judul, pill kategori, serta View project. Modal memuat Overview, Features, Layout bila tersedia, dan Tools. Hindari kartu dengan ukuran identik bila karya membutuhkan hierarki berbeda. Jangan menumpuk tautan interaktif. Gambar informatif memiliki alt text yang relevan dan dimensi untuk menjaga layout.

### Section heading and experience row

Heading memakai urutan semantik yang benar. Indeks boleh ditampilkan bila membantu navigasi visual. Pengalaman memakai kartu dengan periode, jenis kerja, jabatan, perusahaan, dan kontribusi. Ikuti susunan frame desktop dan mobile.

### Field

Jika field diperlukan, label harus terlihat dan terhubung dengan input. Tinggi awal 48 px. Pesan error ditautkan melalui aria-describedby dan menggunakan aria-invalid. Form kontak dengan server berada di luar rilis awal.

### Accessibility

Target WCAG 2.2 AA. Sediakan skip link, landmark, satu H1 per halaman, fokus terlihat, serta target interaksi minimal 44 × 44 px sebagai pedoman desain. Uji kontras teks biasa minimal 4.5:1 dan teks besar minimal 3:1. Batas kontrol yang diperlukan untuk mengenalinya minimal 3:1. Informasi penting tidak boleh disampaikan dengan warna saja.

## Do's and Don'ts

### Anti-slop UI review

Terapkan prinsip dari Antislop UI oleh oggiesutrisna sebagai pemeriksaan desain. Gunakan Unslop oleh Damir Sokolovsky sebagai panduan review tambahan. Ini adalah aturan review yang diterapkan pada dokumen, tanpa ketergantungan runtime atau klaim bahwa plugin telah dipasang.

1. Periksa tujuan setiap warna, garis, ikon, dan animasi. Hapus elemen yang tidak membantu identitas, hierarki, atau interaksi.
2. Periksa penggunaan palet merek. Hindari gradien generik dan glow menyeluruh. Gunakan gradien sesuai frame Introduction, Contact, dan bagian konten. Periksa kontras teks pada setiap bidang. Grid putih 10% digunakan pada Introduction dan Contact sesuai PRD.
3. Periksa variasi komposisi. Gunakan bento sesuai kebutuhan PRD. Hindari kartu seragam, badge dekoratif, dan ikon berulang tanpa kebutuhan konten.
4. Periksa copy dan bukti. Jangan gunakan angka, testimoni, logo klien, status, atau proyek fiktif sebagai fakta.
5. Periksa state dan tujuan interaksi. Tidak boleh ada tautan kosong, kontrol palsu, atau animasi berulang tanpa fungsi.
6. Review desktop dan mobile melalui screenshot. Catat lokasi, temuan, dampak, dan perbaikan. Ulangi review setelah perubahan.

### Release checks

- [ ] Logo memakai SVG asli dan memiliki nama aksesibel.
- [ ] Outfit dan token warna digunakan konsisten.
- [ ] Hierarki terbaca pada 360, 390, 768, 1024, dan 1440 px tanpa overflow horizontal.
- [ ] Navigasi, menu, tautan proyek, dan CTA dapat digunakan dengan keyboard.
- [ ] Kontras, fokus, zoom 200%, dan reduced motion telah diuji.
- [ ] Tidak ada klaim atau data contoh yang dipublikasikan sebagai fakta.
- [ ] Temuan yang menghalangi penggunaan telah diperbaiki sebelum rilis.

### References

- Google Labs DESIGN.md specification — https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
- Antislop UI — https://github.com/oggiesutrisna/omp-anti-slop-integration/blob/main/skills/antislop-ui/SKILL.md
- Unslop by Damir Sokolovsky, CC BY 4.0 — https://github.com/heydamir/unslop
- Portfolio inventory — https://adhityabaguswicaksono.github.io/
- Outfit — https://fonts.google.com/specimen/Outfit
- WCAG 2.2 — https://www.w3.org/TR/WCAG22/
