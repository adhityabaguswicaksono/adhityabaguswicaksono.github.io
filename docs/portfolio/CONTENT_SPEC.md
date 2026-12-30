# Content Specification — ABW Portfolio

## 1. Tujuan

Menetapkan sumber, struktur, dan aturan konten portofolio English dan Bahasa Indonesia. Konten disimpan dalam JSON dengan struktur yang sama di `src/lib/data/en/` dan `src/lib/data/id/`. Teks UI kedua bahasa berada di `src/lib/i18n/messages.ts`.

Kedua folder memuat profile.json, projects.json, experience.json, dan skills.json. Pertahankan ID, URL, path aset, tanggal, dan nama produk yang sama pada kedua bahasa. Teks deskriptif dan teks alternatif diterjemahkan di file masing-masing. Loader memilih konten berdasarkan locale melalui `src/lib/i18n/content.ts`.

## 2. Pemetaan konten

| Section | Sumber | Berkas | Status |
| --- | --- | --- | --- |
| Navigation | Urutan section pada PRD | Konfigurasi navigasi di komponen | Siap dirancang |
| Introduction | Identitas dan peran dari desain | profile.json | Verifikasi teks final |
| About Me | Ringkasan profesional yang diberikan pemilik | profile.json | Adaptasi bahasa Inggris, mencantumkan Figma dan Penpot |
| Projects | Inventaris lama dan PDF proyek yang diberikan | projects.json | Isi PDF dan izin visual perlu diverifikasi |
| Work Experience | Riwayat kerja yang diberikan pemilik | experience.json | Periksa pembaruan riwayat bersama pemilik |
| Skills & Tools | Daftar yang disetujui pada desain | skills.json | Verifikasi daftar final |
| Contact | Email, LinkedIn, dan GitHub milik pemilik | profile.json | URL GitHub cocok dengan profil pemilik dan situs portofolio |
| Footer | Identitas ABW dan tahun saat ini | profile.json dan tahun saat render | Tidak memerlukan data tambahan |

Logo, ikon SVG, dan gambar disimpan sebagai aset. Catat sumber dan izin setiap gambar sebelum publikasi.

### Gaya bahasa Indonesia

Gunakan gaya profesional yang hangat dan natural. Pakai “saya” untuk narasi pemilik, kalimat pendek, dan kata yang mudah dipahami. Pertahankan istilah teknis yang umum seperti front end, wireframe, dan API. Hindari pengulangan serta ungkapan birokratis seperti “merupakan” atau “guna” jika tersedia pilihan yang lebih sederhana.

Contoh narasi:

- Sebelum: “Saya terbuka terhadap peluang sebagai Pengembang Web Front End.”
- Sesudah: “Saya terbuka untuk peluang di bidang pengembangan web front end.”

Gunakan label tombol yang singkat dan jelas, seperti “Lihat proyek” dan “Hubungi saya”. Sesuaikan pesan status agar ramah dan membantu pengunjung memahami langkah berikutnya. Jaga makna, fakta, dan placeholder tetap sama pada kedua bahasa. Setelah mengubah teks UI, perbarui ekspektasi Playwright yang terdampak dan jalankan tes terkait.

## 3. Skema data

### profile.json

| Field | Tipe | Aturan |
| --- | --- | --- |
| name | string | Nama lengkap |
| roles | string[] | Peran profesional untuk Introduction |
| about | string[] | Paragraf About dalam bahasa Inggris |
| introduction | string | Ringkasan untuk Introduction |
| email | string | Alamat email yang disetujui untuk publikasi |
| linkedin | string | URL HTTPS profil LinkedIn |
| github | string | URL HTTPS profil GitHub pemilik |
| contactMessage | string | Ringkasan peluang Front End Web Developer, UI/UX Designer, dan kolaborasi UX Research pada Contact |
| logo | string | Path aset SVG lokal |

### projects.json

Array proyek. Setiap objek memuat `id`, `title`, `categories`, `role`, `description`, `features`, `technologies`, `layouts`, `layoutDescription`, dan `verified`. `id` berupa slug unik. Kategori, fitur, teknologi, dan layout berupa array. Setiap layout berisi `src`, `alt`, serta `description` atau `group` untuk caption. URL proyek bersifat opsional dan hanya ditampilkan jika valid serta boleh dipublikasikan.

Untuk galeri berkelompok, isi `layouts[].group` dengan ID kelompok dan simpan caption bersama di `layoutGroups` dengan ID yang sama. Gambar dalam kelompok tampil berdampingan dan berbagi satu caption. Layout tanpa kelompok tetap memakai `description` sendiri.

Contoh berikut hanya untuk menguji struktur data.

```json
[
  {
    "id": "example-project",
    "title": "Example Project",
    "categories": ["Front End"],
    "role": "Front End Developer",
    "description": "An example responsive interface.",
    "features": ["Responsive layout"],
    "technologies": ["SvelteKit"],
    "layouts": [{ "src": "/images/placeholder.webp", "alt": "Project layout placeholder", "description": "Example interface layout." }]
  }
]
```

Gunakan hingga 10 entri sesuai rancangan awal bila materi nyata tersedia. Jangan membuat proyek atau pencapaian untuk memenuhi jumlah tersebut. Untuk preview, gambar placeholder harus ditandai. Modal menampilkan data proyek yang dipilih, termasuk deskripsi, fitur, teknologi, dan layout yang tersedia.

### experience.json

Array dengan `id`, `company`, `role`, `employmentType`, `startDate`, `endDate`, `highlights`, `technologies`, dan `verified`. Gunakan format YYYY-MM untuk tanggal dan null untuk pekerjaan yang masih berlangsung. Urutkan terbaru terlebih dahulu. Isi highlights hanya berdasarkan kontribusi yang terverifikasi.

### skills.json

Array kelompok dengan `id`, `label`, dan `items` berupa array string. Kelompok sesuai Penpot meliputi Languages, Frameworks, UI Libraries, Runtime, Design & Version Control, Build Tools, Development Skills, Design Skills, dan Project Management Tools. Tampilkan nama sebagai pill yang dapat berpindah baris. Svelte, Penpot, Chakra UI, Git, Plane, Trello, dan Jira termasuk daftar yang diminta. Electron, Docusaurus, Next.js, GitHub, MongoDB, SQL, dan jQuery dikecualikan dari daftar tampilan awal.

## 4. Validasi dan publikasi

- Pastikan ID unik, field wajib terisi, tanggal valid, dan tanggal akhir tidak mendahului tanggal awal.
- Periksa keberadaan aset, teks alternatif, dan URL. Jangan render tautan kosong.
- Gunakan data lama sebagai inventaris. Verifikasi peran, periode, dan kontribusi bersama pemilik.
- Jangan memasukkan data rahasia perusahaan, data pribadi pihak lain, atau metrik tanpa bukti.
- Perubahan JSON memerlukan build dan deployment baru agar tampil di situs.
- Saat mengubah data atau terjemahan, periksa kesesuaian ID, panjang daftar, label, dan placeholder UI.
- Peran yang belum diketahui tetap kosong. Profil, proyek, dan pengalaman yang berstatus `verified: false` serta izin aset perlu dikonfirmasi sebelum publikasi.
