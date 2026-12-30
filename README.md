# Adhitya Bagus Wicaksono — Portfolio

Portofolio pribadi untuk menampilkan profil, keahlian, pengalaman kerja, dan proyek desain serta pengembangan web. Dibangun dengan SvelteKit, TypeScript, dan CSS, lalu dipublikasikan melalui GitHub Pages.

[Kunjungi portofolio](https://adhityabaguswicaksono.github.io/) · [English](#english)

## Fitur

- Bahasa Inggris dan Indonesia dengan pilihan bahasa yang mempertahankan posisi bagian halaman.
- Navigasi responsif, galeri proyek, dan dialog yang mendukung keyboard serta preferensi reduced motion.
- Metadata SEO, Open Graph, Twitter Card, dan halaman status untuk maintenance dan error.
- Pengujian browser desktop dan mobile dengan Playwright.

## Menjalankan secara lokal

Gunakan Node.js 22 sesuai `.nvmrc`, lalu pasang dependensi.

```bash
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite. Untuk memeriksa build produksi, jalankan `npm run build` lalu `npm run preview`.

## Pemeriksaan dan pengujian

```bash
npm run check
npx playwright install chromium
npm run test:e2e
```

Playwright membangun aplikasi dan menjalankan preview produksi secara otomatis. Untuk menjalankan tes interaktif gunakan `npm run test:e2e:ui`. Laporan HTML dapat dibuka dengan `npm run test:e2e:report` setelah tes selesai.

## Struktur utama

| Lokasi | Isi |
| --- | --- |
| `src/routes/` | Halaman utama, versi Indonesia, dan halaman status |
| `src/lib/components/` dan `src/lib/sections/` | Komponen UI dan bagian portofolio |
| `src/lib/data/en/` dan `src/lib/data/id/` | Konten profil, proyek, pengalaman, dan keahlian |
| `src/lib/i18n/` | Terjemahan UI, locale, dan metadata |
| `static/` | Gambar proyek, logo, favicon, dan aset publik |
| `tests/e2e/` | Skenario Playwright |
| `docs/portfolio/` | Spesifikasi, desain, rencana pengujian, dan panduan rilis |

Saat mengubah konten, jaga ID dan path aset tetap sama di kedua bahasa. Panduan gaya bahasa dan skema tersedia di [Content Specification](docs/portfolio/CONTENT_SPEC.md).

## Deployment dan versi

Workflow [GitHub Pages](.github/workflows/pages.yml) membangun situs statis saat ada push ke `main`. Workflow juga dapat dijalankan manual dengan opsi maintenance. Playwright berjalan pada push dan PR ke `main`, serta melalui pemicu manual.

Setelah PR di-merge ke `main`, workflow versioning memilih kenaikan major, minor, atau patch berdasarkan judul PR dan membuat tag serta GitHub Release. Lihat [panduan versioning](docs/portfolio/VERSIONING.md) untuk aturan dan izin yang diperlukan.

---

## English

A personal portfolio showcasing my profile, skills, work experience, and design and web development projects. Built with SvelteKit, TypeScript, and CSS, and hosted on [GitHub Pages](https://adhityabaguswicaksono.github.io/).

### Getting started

Use Node.js 22 as specified in `.nvmrc`, then run:

```bash
npm ci
npm run dev
```

Run `npm run check` for Svelte and TypeScript diagnostics. Install Chromium with `npx playwright install chromium` and run `npm run test:e2e` for desktop and mobile browser tests. Playwright builds and serves the production preview automatically.

Use `npm run build` to generate the static site in `build/` and `npm run preview` to inspect the production build locally. Content lives in `src/lib/data/`, with matching English and Indonesian entries.

Deployment runs on pushes to `main`. Release automation uses merged PR titles to select the version bump. See the [versioning guide](docs/portfolio/VERSIONING.md) and [project documentation](docs/portfolio/README.md) for details.
