# Test Plan — ABW Portfolio

## 1. Tujuan dan lingkungan

Memverifikasi kriteria penerimaan PRD.md, kesesuaian Penpot, validitas konten, dan kesiapan deployment statis. Pengujian dilakukan pada preview lokal dan hasil build statis. Ulangi pemeriksaan utama pada GitHub Pages setelah rilis.

Gunakan viewport 360, 390, 768, 1024, dan 1440 px. Periksa setidaknya Chrome dan Firefox bila tersedia, dengan keyboard dan pointer. Catat browser, ukuran layar, commit, hasil, dan bukti saat menemukan masalah.

## 2. Skenario visual

| ID | Langkah | Hasil yang diharapkan |
| --- | --- | --- |
| V01 | Buka halaman pada setiap viewport. | Tidak ada scroll horizontal, teks terpotong, atau elemen bertumpuk. |
| V02 | Bandingkan Introduction dan Contact dengan Penpot. | Outfit, logo, gradient, serta grid putih opacity 10% sesuai token. |
| V03 | Periksa Navigation dan Footer. | Latar membentang ke tepi layar. Border navbar di bawah dan footer di atas. |
| V04 | Periksa Projects pada semua ukuran. | Bento menyesuaikan lebar, kartu mengikuti konten, dan pills dapat wrap. |
| V05 | Buka modal proyek. | Header, konten, dan footer terpisah dengan border pada batas yang benar. Gambar tidak terdistorsi. |
| V06 | Periksa About, Work Experience, dan Skills & Tools. | Urutan benar, token konsisten, dan daftar terbaca di mobile. |
| V07 | Buka Introduction pada desktop dan mobile dengan tinggi viewport berbeda. | Navbar dan Introduction memenuhi minimal satu layar. Konten tetap terbaca saat tinggi layar pendek atau zoom diperbesar. |
| V08 | Arahkan pointer ke tautan navbar, tekan, dan pindah section. | Hover, pressed, dan indikator aktif terlihat. Judul tujuan tidak tertutup navbar sticky. |
| V09 | Periksa Work Experience pada desktop, tablet, dan mobile. | Periode berada di kiri kartu pada desktop dan di atas kartu pada layar kecil. Kontribusi membungkus tanpa terpotong. |
| V10 | Periksa Skills & Tools pada desktop, tablet, dan mobile. | Grid memakai tiga, dua, atau satu kolom. Pill membungkus tanpa overflow dan kartu terakhir membentang pada tablet. |
| V11 | Periksa Contact dan Footer pada semua ukuran. | Contact dan navbar memenuhi minimal satu viewport. Tombol Contact tersusun vertikal pada mobile. Footer menampilkan logo, tahun, dan Back to Top dengan garis gradien. |

## 3. Skenario interaksi

| ID | Langkah | Hasil yang diharapkan |
| --- | --- | --- |
| F01 | Pilih setiap tautan navigasi lalu scroll manual. | Section tujuan terbuka dan penanda aktif mengikuti posisi. |
| F02 | Buka menu mobile, pilih tujuan, lalu buka dan tutup dengan tombol atau Escape. | Menu menutup sesuai aksi dan tidak menampilkan footer tambahan. |
| F03 | Buka kartu proyek pertama dan kartu lain. | Judul, deskripsi, fitur, teknologi, dan gambar sesuai proyek yang dipilih. |
| F04 | Tutup modal melalui tombol dan Escape. | Modal tertutup, scroll kembali normal, dan fokus kembali ke pemicu. |
| F05 | Pilih email, LinkedIn, dan Back to top. | Email membuka handler mailto, LinkedIn menuju profil yang benar, dan halaman kembali ke atas. |
| F06 | Periksa proyek tanpa gambar layout atau URL. | Tampilan tetap rapi dan tidak ada tautan kosong atau rusak. |
| F07 | Pilih Experience dari navbar. | Section Work Experience terbuka, indikator aktif mengikuti posisi, dan riwayat terurut terbaru terlebih dahulu. |
| F08 | Pilih Skills dari navbar. | Section Skills & Tools terbuka dan indikator aktif mengikuti posisi scroll. |
| F09 | Pilih Contact dari navbar, lalu gunakan Email, LinkedIn, dan Back to Top. | Email membuka aplikasi mail, LinkedIn membuka tab baru, dan Back to Top menuju Home. |
| F10 | Buka Skills, Experience, Projects, lalu Back to Top. Gunakan Back dan Forward. | Perpindahan navbar dan footer mengganti entri saat ini. Scroll halus, indikator mengikuti posisi, dan riwayat tidak menambah setiap section. |
| F11 | Catat posisi horizontal dan lebar navbar serta konten sebelum, saat, dan setelah modal dibuka. Ulangi dengan menu mobile. | Lebar dan posisi horizontal tetap sama. Scroll halaman kembali normal setelah ditutup. |
| F12 | Ulangi F11 dengan scrollbar klasik dan overlay, termasuk Escape dan perubahan ukuran layar. | Tidak ada pergeseran layout saat scroll dikunci atau dilepas. Fokus kembali ke pemicu modal. |
| F13 | Pilih GitHub di Contact, lalu periksa URL, tab tujuan, dan atribut tautan. | Profil `https://github.com/adhityabaguswicaksono` terbuka di tab baru dengan `noopener noreferrer`. |
| V12 | Periksa Introduction dan About pada desktop, tablet, dan mobile. | Setiap section bersama navbar memenuhi minimal satu layar. Hover navbar hanya mengubah warna teks dengan transisi halus. |
| V13 | Buka dan tutup menu mobile serta modal melalui tombol, Escape, dan backdrop modal. | Animasi masuk dan keluar halus. Dengan reduced motion, perubahan langsung tampil dan fokus kembali ke pemicu modal. |
| V14 | Pindah dari Home ke About dan section lain, lalu resize viewport. | Garis aktif bergerak halus dan tetap berada di bawah tautan aktif. Reduced motion menonaktifkan animasi. |
| V15 | Periksa Button tanpa ikon, dengan ikon kiri, kanan, dan keduanya melalui `?components`. Periksa juga Projects dan Contact. | Ikon berukuran 16 px, jarak 8 px, lebar mengikuti konten, dan padding horizontal tombol berbingkai 12 px. View project memakai panah kanan. |
| V16 | Periksa tiga tombol Contact dengan pointer dan keyboard pada desktop, tablet, dan mobile. | Tombol sejajar pada desktop/tablet dan vertikal pada mobile, gap 12 px, ikon kiri 16 px. Hover, focus, dan pressed terlihat. |
| V17 | Periksa halaman maintenance, 404, dan error umum pada desktop, tablet, dan mobile sesuai Penpot. | Aksen atas dan bawah 5 px, logo terpusat di atas ikon, judul tidak bertumpuk dengan deskripsi, ukuran judul error mobile 32 px, dan tombol kembali dapat difokuskan. |

## 4. Aksesibilitas

- A01. Navigasikan dengan Tab dan Shift+Tab. Fokus terlihat dan urutannya masuk akal.
- A02. Saat modal terbuka, fokus berada di dalam dialog dan tidak berpindah ke latar.
- A03. Tombol ikon memiliki nama aksesibel. Menu mengumumkan state terbuka dan tertutup.
- A04. Periksa heading, landmark, bahasa dokumen, serta teks alternatif gambar.
- A05. Periksa kontras teks normal minimal 4,5:1 dan teks besar minimal 3:1. Penanda aktif juga terbaca tanpa bergantung pada warna.
- A06. Aktifkan reduced motion. Transisi yang tidak penting berkurang atau dinonaktifkan.

## 5. Data dan build

| ID | Pemeriksaan | Hasil yang diharapkan |
| --- | --- | --- |
| D01 | Validasi seluruh JSON. | Field wajib tersedia, ID unik, tanggal valid dan berurutan. |
| D02 | Periksa seluruh aset dan URL. | File tersedia, alt sesuai, dan tautan yang ditampilkan valid. |
| D03 | Tinjau konten bersama pemilik. | Peran, periode, kontribusi, dan izin gambar terverifikasi. Tidak ada data rahasia. |
| B01 | Jalankan pemeriksaan tipe dan lint yang dikonfigurasi. | Tidak ada error yang menghalangi build. |
| B02 | Jalankan build dengan adapter-static. | HTML dan aset dihasilkan tanpa server runtime. |
| B03 | Sajikan hasil build melalui server statis lokal. | Halaman, font, gambar, dan interaksi berfungsi. |
| B04 | Jalankan workflow Pages setelah rilis disetujui. | Deployment berhasil dan URL utama menampilkan versi yang diharapkan. |

## 6. Otomasi Playwright

### Pengujian multilingual

| ID | Cakupan | Pemeriksaan |
| --- | --- | --- |
| I01 | Route dan bahasa | Memeriksa URL, atribut `lang`, dan profil. |
| I02 | Pemilih bahasa | Memeriksa hash, menu mobile, dan penggantian entri history. |
| I03 | Modal | Memeriksa teks dan label dialog Indonesia serta penutupan. |
| I04 | SEO dan status | Memeriksa canonical, hreflang, Open Graph, dan maintenance. |
| I05 | Layout dan fokus | Memeriksa lebar 320, 768, dan 1440 px, modal sempit, serta fokus keyboard. |

Semua skenario browser berada di `tests/e2e/portfolio.spec.ts` dalam kelompok `Multilingual portfolio`.

Sebelum rilis, periksa hasil `npm run build` untuk HTML kedua locale, metadata, halaman status, dan fallback `404.html`. Skenario browser dijalankan melalui `npm run test:e2e`.

Build normal dan maintenance telah diperiksa secara lokal. Suite terakhir menghasilkan 35 tes lulus dan 1 dilewati menggunakan Chrome lokal. Hasil GitHub Actions perlu diperiksa setelah perubahan dikirim.

Skenario di `tests/e2e/portfolio.spec.ts` berjalan pada Chromium desktop dan emulasi Pixel 7.

| Area | Pemeriksaan otomatis |
| --- | --- |
| Navigasi | Tautan menuju section, hash, dan penanda aktif. |
| Menu mobile | Buka, tutup dengan Escape, fokus kembali, dan scroll dipulihkan. |
| Modal proyek | Fokus awal dan kembali ke pemicu, penutupan, serta header tetap saat isi digulir. |
| Lebar halaman | Lebar viewport, body, dan navbar sebelum, selama, serta setelah modal. |
| Back to Top | Kembali ke Introduction. |
| Animasi | Reveal saat masuk viewport dan dukungan reduced motion. |
| Kontak | Email, LinkedIn, dan GitHub memiliki URL serta atribut tautan yang sesuai pada kedua bahasa. |
| Riwayat navigasi | Perpindahan section dan Back to Top mengganti entri history. |
| Detail proyek | Dua proyek berbeda membuka dialog yang sesuai dan dapat ditutup melalui backdrop. |

Jalankan `npm ci`, lalu `npx playwright install chromium` dan `npm run test:e2e`. Gunakan `npm run test:e2e:ui` untuk mode interaktif. Workflow `playwright.yml` berjalan saat push ke `main`, pull request menuju `main`, atau dipicu manual dari branch mana pun. Workflow memasang dependensi browser dan mengunggah laporan HTML sebagai artifact. Buka laporan yang diunduh dengan `npx playwright show-report`.

### Regresi konten dan lokalisasi

Hasil Playwright setelah revisi bahasa Indonesia menunjukkan ekspektasi lama untuk teks pengantar, judul maintenance, nama tombol menu, dan judul E-CPO. Ekspektasi diperbarui agar sesuai dengan teks yang tampil. Tes tambahan memeriksa judul UUD RI 1945 serta enam gambar dalam empat kelompok galeri pada kedua bahasa.

Pada pengujian ulang pertama, dua tes desktop berhenti saat navigasi belum siap. Pengujian ulang berikutnya menghasilkan 37 tes lulus dan 1 dilewati sesuai skenario menu mobile pada desktop. Penyebab keterlambatan navigasi pada percobaan pertama belum dipastikan. Jika muncul lagi, periksa laporan HTML dan proses hidrasi.

Playwright kini membangun aplikasi dan menjalankan preview hasil build agar pengujian memakai versi produksi. Pratinjau komponen diaktifkan melalui `VITE_COMPONENT_PREVIEW=true` pada build pengujian saja. Parameter `?components` dibaca setelah halaman dipasang di browser agar prerender tetap berjalan. Pengujian dengan `CI=true` lulus 37 tes dan melewati 1 tes menu mobile pada desktop.

## 7. Kriteria rilis

Semua skenario fungsi utama, aksesibilitas keyboard, validasi konten, dan build harus lulus. Catat masalah visual yang tersisa beserta dampaknya untuk ditinjau pemilik. Jika deployment gagal, gunakan commit stabil sebelumnya sesuai TECHNICAL_SPEC.md.
