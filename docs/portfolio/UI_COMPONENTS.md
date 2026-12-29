# UI Components

Referensi visual utama adalah halaman **02 UI Components** dan **06 Projects** di Penpot.

## Komponen

| Komponen | Penggunaan |
| --- | --- |
| `Logo` | Varian blue, white, dan ink dari ekspor Penpot. Gunakan `alt=""` untuk logo dekoratif. |
| `Icon` | Ikon SVG dengan warna mengikuti teks. Isi `label` jika ikon menyampaikan informasi sendiri. |
| `IconButton` | Tombol ikon persegi dengan varian Primary, Secondary, Ghost dan ukuran S 40, M 48, L 56 px. Ikon S/M 16 px dan L 24 px. Label aksesibel wajib diisi. Dipakai untuk menu navigasi dan penutup modal. |
| `Button` | Varian primary, secondary, inverse, dan ghost. Mendukung ukuran, ikon kiri/kanan independen, tautan, dan state disabled. |
| `Pill` | Category untuk kategori proyek dan skill untuk teknologi atau keterampilan. |
| `ProjectCard` | Menerima proyek, indeks berbasis nol, dan callback `onOpen` beserta tombol pemicu. |
| `ProjectModal` | Menerima proyek terpilih atau null, callback `onClose`, dan opsional `returnFocus`. |
| `StatusPage` | Menampilkan maintenance, 404, atau error umum. Logo berada di tengah di atas ikon dengan jarak 24 px. Aksen gradien atas dan bawah setebal 5 px. Judul error umum memakai lebar hingga 720 px dan ukuran 32 px pada mobile. |

Modal menggunakan dialog native untuk pengelolaan fokus dan Escape. Saat ditutup, fokus kembali ke tombol pemicu. Layout yang belum tersedia ditampilkan sebagai placeholder.

`Button` memakai `iconLeft` dan `iconRight` dengan nama dari `IconName`. Keduanya opsional dan dapat dipakai bersamaan. Ikon berukuran 16 px pada semua ukuran tombol. Lebar tombol mengikuti konten, padding horizontal 12 px untuk tombol berbingkai, dan jarak ikon ke teks 8 px. Ghost tampil tanpa kotak dan padding visual. Area klik diperluas secara vertikal tanpa mengubah tata letak. Aksi View project memakai ghost dengan Arrow Right di kanan. Email, LinkedIn, dan GitHub memakai ikon di kiri.

`IconButton` mengikuti perilaku `Button` untuk warna varian, hover, pressed, disabled, transisi, dan fokus keyboard. Efek skala saat ditekan mengikuti preferensi reduced motion.

Gunakan `href` untuk tautan dan `onclick` untuk aksi. `replaceState` mengganti entri riwayat SvelteKit pada tautan. `ariaLabel` dan `ariaHaspopup` tersedia untuk aksi yang memerlukan nama atau informasi dialog aksesibel. Back to Top di Footer memakai Ghost dengan Arrow Up di kanan.

Warna, judul cover, dan dekorasi proyek dipetakan di `src/lib/project-covers.ts`. Ikon berasal dari Font Awesome Free 6.4.2 yang tersedia di repo, dengan lisensi di `static/licenses/fontawesome.txt`. Penpot mencantumkan Font Awesome Free 6.7.2.

## Pratinjau pengembangan

Jalankan `npm run dev`, lalu buka alamat yang ditampilkan dengan parameter `?components`. Pratinjau hanya tersedia dalam mode development dan mencakup contoh komponen serta modal proyek.
