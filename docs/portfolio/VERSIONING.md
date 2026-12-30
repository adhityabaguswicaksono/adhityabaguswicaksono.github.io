# Versioning rilis

Setiap PR yang di-merge ke `main` menaikkan versi berdasarkan **judul PR**. Versi mengikuti format `MAJOR.MINOR.PATCH`.

Khusus rilis awal redesign, jika paket sudah `3.0.0` dan tag `v3.0.0` belum ada, workflow menerbitkan `v3.0.0` terlebih dahulu. Setelah tag tersebut tersedia, aturan kenaikan di bawah berlaku untuk PR berikutnya.

| Judul PR | Kenaikan | Contoh dari v3.0.0 |
| --- | --- | --- |
| `feat!: redesign portfolio` atau `fix!: change public behavior` | Major | v4.0.0 |
| `feat: add new project` atau `feat(ui): add gallery` | Minor | v3.1.0 |
| `fix: correct navigation`, `copy: update wording`, atau judul biasa | Patch | v3.0.1 |

Tanda `!` sebelum titik dua menandai perubahan breaking. Scope seperti `feat(ui)!:` juga didukung. Workflow membaca judul PR, tanpa memeriksa isi commit atau deskripsi PR. Gunakan judul yang sesuai sebelum merge.

## Cara kerja

1. Buat PR menuju `main` dan jalankan pemeriksaan seperti biasa.
2. Setelah PR di-merge, workflow **Release version after merge** berjalan pada push ke `main`. Workflow memeriksa asosiasi SHA dengan PR yang sudah di-merge. Push langsung dan PR yang ditutup tanpa merge tidak menghasilkan rilis.
3. Workflow memperbarui `package.json` dan `package-lock.json`, lalu mendorong commit versi dan tag bersama-sama.
4. Workflow membuat GitHub Release dengan catatan perubahan otomatis.

Kenaikan major mereset minor dan patch ke nol. Kenaikan minor mereset patch ke nol. Commit di branch fitur dan push langsung ke `main` tidak menaikkan versi. Jika workflow dijalankan ulang setelah tag dibuat, workflow melanjutkan pembuatan release tanpa menaikkan versi lagi. Jika dua merge berdekatan, workflow mencoba ulang push terhadap `main` terbaru.

## Persiapan dan penanganan kegagalan

- Izinkan GitHub Actions menulis isi repository melalui **Settings → Actions → General → Workflow permissions**. Workflow meminta `contents: write`.
- Aturan branch protection atau ruleset harus mengizinkan bot melakukan push commit versi ke `main` dan membuat tag. Jika aturan melarangnya, sesuaikan aturan yang disetujui pemilik repo sebelum memakai alur ini.
- Periksa tab Actions jika rilis gagal. Setelah izin atau konflik tag diselesaikan, jalankan ulang job yang gagal.
- Workflow memakai `push` ke `main` dan hanya checkout kode yang sudah masuk `main`. Izin `pull-requests: read` dipakai untuk memeriksa asosiasi commit dengan PR.
- Push menggunakan `GITHUB_TOKEN` umumnya tidak memicu workflow lain. Deploy Pages tetap berjalan dari push merge ke `main`; commit versi hanya mengubah metadata paket.
