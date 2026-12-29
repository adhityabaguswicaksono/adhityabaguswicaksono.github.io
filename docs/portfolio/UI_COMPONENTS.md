# UI Components

Referensi visual utama adalah halaman **02 UI Components** dan **06 Projects** di Penpot.

## Komponen

| Komponen | Penggunaan |
| --- | --- |
| `Logo` | Varian blue, white, dan ink dari ekspor Penpot. Gunakan `alt=""` untuk logo dekoratif. |
| `Icon` | Ikon SVG dengan warna mengikuti teks. Isi `label` jika ikon menyampaikan informasi sendiri. |
| `Button` | Varian primary, secondary, inverse, dan ghost. Mendukung ukuran, ikon, tautan, dan state disabled. |
| `Pill` | Category untuk kategori proyek dan skill untuk teknologi atau keterampilan. |
| `ProjectCard` | Menerima proyek, indeks berbasis nol, dan callback `onOpen` beserta tombol pemicu. |
| `ProjectModal` | Menerima proyek terpilih atau null, callback `onClose`, dan opsional `returnFocus`. |

Modal menggunakan dialog native untuk pengelolaan fokus dan Escape. Saat ditutup, fokus kembali ke tombol pemicu. Layout yang belum tersedia ditampilkan sebagai placeholder.

Warna, judul cover, dan dekorasi proyek dipetakan di `src/lib/project-covers.ts`. Ikon berasal dari Font Awesome Free 6.4.2 yang tersedia di repo, dengan lisensi di `static/licenses/fontawesome.txt`. Penpot mencantumkan Font Awesome Free 6.7.2.

## Pratinjau pengembangan

Jalankan `npm run dev`, lalu buka alamat yang ditampilkan dengan parameter `?components`. Pratinjau hanya tersedia dalam mode development dan mencakup contoh komponen serta modal proyek.
