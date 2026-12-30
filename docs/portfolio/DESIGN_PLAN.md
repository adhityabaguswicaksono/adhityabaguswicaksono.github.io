# ABW Portfolio — Design Plan

## 1. Tujuan dan batasan

Dokumen ini mengarahkan desain portofolio Adhitya Bagus Wicaksono di Penpot, dari struktur halaman hingga prototype dan review. Tujuannya agar recruiter dan calon klien dapat memahami peran, melihat bukti karya, membaca kontribusi, dan menemukan kontak.

Gunakan `DESIGN.md` sebagai sumber token visual. Gunakan `DESIGN_REVIEW.md` untuk pemeriksaan dan pencatatan temuan. Arah visual Swiss Blue Editorial mengikuti referensi Opening, palet biru ABW, logo SVG asli, dan font Outfit.

Lingkup dokumen ini meliputi wireframe, desain visual, komponen, state, layout responsif, prototype, dan handoff desain. Untuk implementasi aplikasi gunakan PRD.md, TECHNICAL_SPEC.md, CONTENT_SPEC.md, IMPLEMENTATION_PLAN.md, dan TEST_PLAN.md.

## 2. Fitur dan keputusan desain

| Fitur | Prioritas desain | Arahan |
| --- | --- | --- |
| Hero | Utama | Nama, peran, ringkasan, logo SVG, View Projects dan Contact Me |
| Projects | Utama | Bento responsif dengan gambar dan kontribusi |
| Project Detail | Utama | Modal berisi deskripsi, fitur, teknologi, dan layout yang tersedia |
| About | Utama | Ringkasan profesional dan foto disetujui atau penjelasan proses |
| Experience | Utama | Riwayat kronologis terbalik dengan kontribusi terverifikasi |
| Skills & Tools | Utama | Kartu kelompok dan pill sesuai CONTENT_SPEC.md |
| Contact dan Footer | Utama | Email serta tautan profesional yang terverifikasi |
| Navigasi aktif | Utama | Penanda bagian aktif yang terbaca melalui garis dan teks |
| Menu mobile | Utama | Panel navigasi, state terbuka dan tertutup, fokus |
| Download CV | Di luar lingkup awal | Pertimbangkan pada pengembangan berikutnya jika CV final disetujui |
| Filter proyek | Di luar lingkup awal | Kategori tampil sebagai pill tanpa kontrol filter |
| Dark mode | Di luar lingkup awal | Memerlukan keputusan dan desain tambahan |
| Animasi logo | Opsional | Transisi singkat dengan tujuan jelas dan versi reduced motion |

Jangan menampilkan fitur opsional sebagai kontrol aktif sebelum konten dan perilakunya ditentukan.

## 3. Struktur dan alur

### Landing page

1. Navigation — Logo menuju Home, tautan Home, About, Skills, Experience, Projects, Contact.
2. Introduction — Nama sebagai H1, role, ringkasan, dua CTA, logo besar di bidang navy.
3. About Me — Ringkasan dan materi pendukung yang disetujui.
4. Skills & Tools — Kartu kelompok dan pill sesuai CONTENT_SPEC.md.
5. Experience — Periode, jabatan, organisasi, kontribusi.
6. Projects — Bento grid responsif dan modal detail proyek.
7. Contact — Email dan profil profesional yang valid.
8. Footer — Identitas, tautan profesional, dan kembali ke atas bila diperlukan.

### Alur prototype

- View Projects menuju Projects, lalu buka modal detail dan tutup untuk kembali ke daftar.
- Contact Me menuju Contact, lalu pilih email atau profil yang tersedia.
- Menu mobile dibuka, tujuan dipilih, lalu menu tertutup. Sediakan rancangan penutupan melalui tombol dan Escape.
- Setiap kartu membuka modal proyek yang sesuai. Tombol tutup dan Escape mengembalikan fokus ke pemicu. Demo dan Source hanya muncul jika tautan tersedia.

## 4. Inventaris konten

Sumber awal adalah portofolio lama di https://adhityabaguswicaksono.github.io/. Pilihan berikut merupakan usulan, belum persetujuan publikasi.

| Proyek | Peran yang tercantum | Materi yang perlu disiapkan |
| --- | --- | --- |
| Web Loyalty Sucor Sekuritas | UI/UX Designer & Front End Website Developer | Screenshot yang boleh dipakai, kontribusi, tautan |
| Web SI DOMANI | UI/UX Designer & Front End Website Developer | Screenshot, konteks masalah, kontribusi |
| Web POQIR | UI/UX Designer & Front End Website Developer | Screenshot, proses, tautan yang masih aktif |
| Web Mega Karya Konstruksi | UI/UX Designer | Visual desain yang disetujui dan ringkasan peran |

Gunakan hingga 10 proyek sesuai kelengkapan materi dan persetujuan pemilik. Verifikasi peran, periode, teknologi, dan URL bersama pemilik. Jangan membuat metrik, hasil, atau tautan. Untuk preview, tandai placeholder secara eksplisit. Materi rahasia memerlukan izin atau penggantian dengan ringkasan anonim yang disetujui.

Untuk setiap proyek, siapkan judul, peran, ringkasan, visual, teknologi yang diketahui, serta tujuan tautan. Modal menampilkan deskripsi, fitur, teknologi, dan layout yang tersedia. Konteks dan hasil dapat ditambahkan bila terverifikasi.

## 5. Struktur file Penpot

File ABW Portfolio — Design System memuat halaman berikut.

| Halaman | Isi |
| --- | --- |
| 00 Cover | Identitas ABW |
| 01 Foundations | Palet, tipografi, spacing, grid |
| 02 UI Components | Icon, Button, Brand, Pill, Project Modal, Project Card, Experience Item, Skill Tag, state navigasi |
| 03 Navigation | Desktop, tablet, mobile, menu mobile terbuka |
| 04 Introduction | Hero responsif |
| 05 About Me | Profil responsif |
| 06 Projects | Bento responsif dan modal untuk 10 proyek |
| 07 Work Experience | Riwayat responsif |
| 08 Skills & Tools | Kelompok keterampilan dan pill |
| 09 Contact | Kontak dan catatan interaksi |
| 10 Footer | Logo, hak cipta, Back to Top |

Gunakan frame desktop, tablet, dan mobile sebagai acuan komposisi. Catat temuan melalui DESIGN_REVIEW.md.

## 6. Foundations

- Gunakan token warna, tipografi, radius, dan gradien pada DESIGN.md sesuai frame Penpot.
- Grid referensi desktop 12 kolom, margin 64 px, gutter 24 px. Tablet 8 kolom, margin 32 px, gutter 16 px. Mobile 4 kolom, margin 20 px, gutter 16 px.
- Frame utama berukuran 1440, 768, dan 430 px. Periksa juga 360, 390, dan 1024 px untuk implementasi.

## 7. Component library

| Komponen | Varian dan state |
| --- | --- |
| Logo | Biru pada terang, terang pada navy, mark jika disetujui |
| Navigation | Desktop, mobile tertutup dan terbuka, tautan aktif dan fokus |
| Button | Primary, secondary, inverse, default, hover, focus, active, disabled jika relevan |
| Section heading | Judul dengan indeks opsional dan garis pemisah |
| Project entry | Featured dan regular, visual, metadata, tautan kondisional |
| Experience row | Desktop dan mobile |
| Skill group | Judul kategori dan daftar |
| Contact dan Footer | Email, tautan profesional, logo |
| Field | Label, helper, error, disabled bila diperlukan untuk perluasan |
| Icon | SVG konsisten dengan label aksesibel untuk aksi tanpa teks |

Pusatkan teks dan ikon pada tombol. Target area interaksi minimal 44 × 44 px sebagai pedoman desain. Field tidak perlu muncul di landing jika tidak ada fungsi yang memerlukannya.

## 8. Arahan visual per bagian

### Hero

Logo putih berada di atas nama, peran, ringkasan, serta CTA yang rata tengah. Latar memakai gradien gelap dan grid putih 10%. Ikuti ukuran teks dan susunan pada frame Introduction.

### Projects dan detail

Gunakan bento grid responsif sesuai Penpot dengan lebar kartu bervariasi. Cover menampilkan nama proyek dan aksen grafis sesuai frame. Detail dibuka melalui modal. Cover kartu mengikuti bidang warna pada frame Penpot. Layout proyek ditampilkan di modal jika tersedia. Metadata ringkas berisi peran dan teknologi yang terverifikasi. Pada detail, susun konteks, masalah, kontribusi, proses, hasil, dan keterbatasan sesuai bukti yang tersedia.

### About dan Experience

Introduction dan About Me menggunakan tinggi minimum viewport dikurangi navbar pada seluruh ukuran. About menyebut Figma dan Penpot.

About memakai gradien ice, logo dan heading di kiri serta paragraf di kanan pada desktop. Experience memakai kartu riwayat terbaru terlebih dahulu. Ikuti susunan vertikal pada mobile.

Pemilih bahasa EN/ID mengikuti frame **03 Navigation** pada desktop, tablet, dan menu mobile expanded. State default, hover, focus, pressed, dan selected dicatat pada board **Language switcher / Interaction states** di **02 UI Components**. Gunakan label bahasa lengkap untuk nama aksesibel dan pertahankan penanda pilihan aktif.

### Skills, Contact, dan Footer

Skills memakai pill sesuai kelompok pada CONTENT_SPEC.md tanpa persentase yang tidak terukur. Contact memakai gradien gelap dengan CTA Email, LinkedIn, dan GitHub. Footer tetap ringkas dengan Back to Top.

## 9. Responsif dan aksesibilitas

Pertahankan urutan baca yang logis. Pada mobile, pindahkan grafis setelah CTA, susun proyek satu kolom, dan pastikan navigasi tidak menutupi judul. Pada tablet gunakan dua kolom hanya jika ruang cukup.

Target WCAG 2.2 AA untuk desain. Uji kontras teks normal minimal 4.5:1, teks besar minimal 3:1, dan batas kontrol yang diperlukan minimal 3:1. Rancang fokus terlihat, label kontrol, skip link, dan penanda aktif selain warna. Motion sekitar 160 ms bila berguna, dengan alternatif reduced motion.

## 10. Tahapan pengerjaan

1. Verifikasi konten dan aset logo.
2. Buat Foundations dan token.
3. Buat master Components dan state yang relevan.
4. Susun wireframe seluruh alur.
5. Terapkan visual desktop dan detail proyek.
6. Adaptasi tablet serta mobile.
7. Hubungkan prototype dan periksa alur.
8. Jalankan DESIGN_REVIEW.md, perbaiki temuan, dan ulangi pemeriksaan.
9. Siapkan handoff desain berisi token, aset, ukuran, state, dan keputusan yang disetujui.

## 11. Keputusan terbuka

- Persetujuan proyek unggulan dan materi yang boleh dipublikasikan.
- Pilihan logo SVG utama dan varian terang yang disetujui.
- Foto atau materi proses untuk About.
- URL kontak dan profil profesional yang valid.
- Ketersediaan CV final serta kebutuhan filter proyek atau tema alternatif.

Desain dianggap siap untuk handoff setelah alur utama, layout responsif, dan temuan kritis selesai direview.
