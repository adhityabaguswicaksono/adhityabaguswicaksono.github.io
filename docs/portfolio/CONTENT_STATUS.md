# Status konten Tahap 3

Data di `src/lib/data/` berasal dari teks frame Penpot yang sudah terbaca dan inventaris situs lama. Semua profil, proyek, dan pengalaman ditandai `verified: false` sampai pemilik mengonfirmasi isinya. Data draft dapat digunakan untuk preview lokal.

## Perlu dilengkapi

- Profil, email, LinkedIn, dan daftar skills perlu konfirmasi sebelum publikasi.
- Data proyek lama telah dihapus. E-CPO memuat deskripsi, fitur, tools, peran, dan galeri dari informasi serta ZIP yang diberikan pemilik.
- Pemilik mengonfirmasi isi screenshot E-CPO merupakan data dummy. Sebanyak 13 layar dipilih dari ZIP dan dikonversi ke WebP lossless tanpa mengubah isi gambar.
- Riwayat kerja mengikuti teks Penpot yang telah terbaca. Periksa tanggal, jabatan, dan kontribusi dengan pemilik. Periode China ComService Indonesia berbeda dari data situs lama.
- Varian logo blue, white, dan ink telah disiapkan dari Penpot untuk Navigation, Introduction, dan About Me. Logo ink tersimpan di `static/logos/abw-ink.svg`.

Galeri E-CPO memakai aset lokal dari ZIP. Konten Indonesia dipetakan ke ID proyek yang sama dengan data dasar bahasa Inggris.
