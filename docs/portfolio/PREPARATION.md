# Persiapan migrasi portofolio

Dokumen ini mencatat inventaris sebelum migrasi. File Next.js dan aset lama sudah dibersihkan dari branch aktif. Riwayat Git menyimpan sumber awal pada commit yang tercatat di bawah.

## Referensi Git

- Branch pengembangan `feature/portfolio-redesign`.
- Commit awal dan `main` lokal `9d955ea74bbd72e621dba1413239d014b7491cba` (Minor Update - Data and Font Package).
- `main` tercatat mengikuti `origin/main` pada pemeriksaan lokal. Commit ini menjadi acuan pemulihan versi lama.
- Workflow aktif berada di `.github/workflows/pages.yml` dan membangun SvelteKit untuk GitHub Pages.

## Inventaris sumber

- `app/`, `data/index.js`, `public/`, dan konfigurasi Next.js menjadi referensi versi lama.
- `data/index.js` memuat konten ID dan EN, riwayat kerja, proyek, skills, dan kontak. Konten baru menggunakan bahasa Inggris.
- `public/picture/beranda/logoAbwBlue.svg` adalah logo lama berwarna #0070D7. Cocokkan dengan varian logo Penpot sebelum migrasi. Introduction dan Contact memerlukan varian terang.
- `public/picture/riwayat-proyek/` memuat 15 gambar proyek lama.
- `public/picture/riwayat-pekerjaan/` memuat logo Sucor Sekuritas dan China Comservice Indonesia.
- `public/picture/keahlian/` berisi ikon skills lama. Penpot memakai nama dalam pill.
- `public/picture/tentang-saya/` berisi foto lama. About pada Penpot menggunakan logo dan teks.
- Aset pendidikan, sertifikasi, dan organisasi tersedia di folder `riwayat-pendidikan`, `riwayat-sertifikasi`, dan `riwayat-organisasi`. Ketiganya di luar lingkup awal.
- Font Awesome lama beserta lisensi tersedia di `public/fontawesome/`. Migrasikan hanya ikon yang diperlukan dan sertakan lisensinya. Outfit belum tersedia sebagai font lokal dalam inventaris ini.

## Proyek pada Penpot

| Urutan | Proyek | Aset lama |
| --- | --- | --- |
| 01 | BreezeX | `riwayat-proyek/kipasAnginBreezeX.png` |
| 02 | Attendify | Belum ditemukan |
| 03 | Rodja Donation | Belum ditemukan |
| 04 | Rodja TV | Belum ditemukan |
| 05 | JOD Indonesia | Belum ditemukan |
| 06 | GoCas | Belum ditemukan |
| 07 | AClean | Belum ditemukan |
| 08 | SI DOMANI | `riwayat-proyek/siDomani.png` |
| 09 | FISHKU | Belum ditemukan |
| 10 | SPOT | Belum ditemukan |

Path gambar pada tabel relatif terhadap `public/picture/`. Gambar lama belum dipastikan sesuai layout atau memiliki izin publikasi. Nama dan kategori mengikuti Penpot. Isi modal, fitur, teknologi, serta layout yang belum tersedia perlu dilengkapi dari materi pemilik. Jangan menganggap teks contoh pada frame sebagai bukti hasil proyek.

Gambar lama lain meliputi `abwWeb.png`, `adminLanpu.png`, `alamku.png`, `animeNews.png`, `ecpo.png`, `lanpu.png`, `loyaltySucorSekuritas.png`, `mangaBook.png`, `mkk.png`, `mymaps.png`, `poqir.png`, `quranIndonesia.png`, dan `ufood.png`.

## Konten yang perlu diperiksa

- Riwayat lama mencatat Sucor Sekuritas dan China Comservice Indonesia. Penpot juga menampilkan PT. Ganda Visi Jayatama dan Fishku Indonesia. Cocokkan jabatan, periode, serta kontribusi dengan pemilik sebelum membuat JSON.
- Email dan LinkedIn di data lama cocok dengan tujuan pada catatan interaksi Contact di Penpot. Status aktif dan izin publikasi belum diverifikasi.
- Gunakan kelompok skills dan teks Introduction serta About dari Penpot sebagai acuan awal.
- Simpan konten belum terverifikasi sebagai catatan pengembangan. Gunakan placeholder berlabel pada preview bila aset belum tersedia.
