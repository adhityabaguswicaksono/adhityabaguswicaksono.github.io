# ABW Portfolio — Design Review

## 1. Tujuan

Gunakan dokumen ini untuk review desain Penpot terhadap DESIGN.md dan DESIGN_PLAN.md. Review mencakup wireframe, visual, komponen, responsif, dan prototype. Pemeriksaan kode serta deployment berada di luar lingkup saat ini.

Checklist di bawah mencakup pemeriksaan lanjutan. Penyelarasan token dan komposisi mengacu pada frame Penpot yang diperiksa. Review aksesibilitas dan seluruh state masih perlu dilakukan.

## Catatan implementasi tahap 6

### Revisi urutan dan tinggi section

- Navbar mengikuti Home, About, Skills, Experience, Projects, Contact. Hover dan pressed memakai perubahan warna teks.
- Frame Introduction dan About Me pada desktop, tablet, dan mobile memakai tinggi minimum satu layar setelah dikurangi navbar.
- About Me mencantumkan Figma dan Penpot. Verifikasi riwayat Back dan Forward serta tampilan browser tetap diperlukan.

- Navigation mengikuti frame 03 Navigation dengan state hover dan pressed tambahan untuk interaksi pointer.
- Introduction mengikuti frame 04 Introduction. Sesuai arahan pemilik, tinggi minimum disesuaikan dengan viewport setelah dikurangi tinggi navbar.
- About Me mengikuti frame 05 About Me. Logo ink diekspor dari Penpot.
- Review visual browser untuk perubahan tinggi Introduction dan pengujian keyboard masih perlu dilakukan pada tahap verifikasi.

## 2. Acuan

- DESIGN.md — token dan identitas visual.
- DESIGN_PLAN.md — struktur, fitur, dan alur desain.
- Antislop UI oleh oggiesutrisna — https://github.com/oggiesutrisna/omp-anti-slop-integration/blob/main/skills/antislop-ui/SKILL.md
- Unslop oleh Damir Sokolovsky, CC BY 4.0 — https://github.com/heydamir/unslop
- WCAG 2.2 — https://www.w3.org/TR/WCAG22/

Panduan anti-slop dipakai sebagai pemeriksaan editorial. Penilaian tidak mengidentifikasi asal desain atau menjamin skor dari alat pendeteksi.

## 3. Tahap pemeriksaan

| Tahap | Bukti | Hasil yang diharapkan |
| --- | --- | --- |
| Wireframe | Frame landing dan detail | Urutan konten serta tujuan navigasi jelas |
| Foundations | Token, logo, tipografi, grid | Nilai sesuai DESIGN.md |
| Components | Master dan state | Komponen konsisten serta dapat digunakan ulang |
| Visual | Desktop dan mobile | Hierarki dan identitas ABW terjaga |
| Prototype | Alur navigasi dan proyek | Semua jalur utama memiliki tujuan |
| Handoff | Frame final dan catatan | Aset, token, ukuran, dan keputusan tersedia |

## 4. Checklist visual dan anti-slop

- [ ] Logo memakai SVG asli dengan proporsi dan ruang bebas terjaga.
- [ ] Outfit digunakan konsisten pada seluruh teks antarmuka.
- [ ] Warna mengikuti token ABW dan aksen tidak tersebar tanpa tujuan.
- [ ] Gradien, bayangan, glow, dan garis memiliki fungsi visual yang jelas.
- [ ] Grid membantu alignment. Grid putih 10% dibatasi pada Introduction dan Contact sesuai PRD.
- [ ] Komposisi proyek mengikuti isi. Kartu seragam hanya digunakan bila membantu perbandingan.
- [ ] Tidak ada badge, ikon, atau dekorasi yang mengulang informasi tanpa manfaat.
- [ ] Jarak membedakan kelompok konten dan bagian halaman.
- [ ] Nama, peran, dan CTA memiliki hierarki yang jelas.
- [ ] Visual proyek relevan dan penggunaannya disetujui.
- [ ] Tidak ada klaim hasil, angka, testimoni, atau proyek fiktif yang ditampilkan sebagai fakta.

## 5. Checklist komponen dan interaksi

- [ ] Master komponen memiliki instance pada frame yang sesuai.
- [ ] Button memiliki state default, hover, fokus, dan active bila relevan.
- [ ] Teks serta ikon tombol berada di tengah dan tidak terpotong.
- [ ] Navigasi menunjukkan bagian aktif dengan indikator selain warna.
- [ ] Menu mobile memiliki state terbuka dan tertutup serta tujuan yang jelas.
- [ ] View Projects dan Contact Me menuju bagian yang tepat.
- [ ] Modal proyek dapat ditutup dengan tombol atau Escape dan fokus kembali ke pemicu.
- [ ] Demo, Source, dan Download CV hanya dirancang sebagai aksi aktif jika aset atau URL tersedia.
- [ ] Filter proyek dan tema alternatif hanya dirancang jika keputusan fitur telah disetujui.

## 6. Checklist responsif dan aksesibilitas

- [ ] Frame 360, 390, 768, 1024, dan 1440 px diperiksa.
- [ ] Nama, logo, gambar, dan kontrol tidak terpotong pada lebar yang diperiksa.
- [ ] Urutan baca tetap masuk akal ketika kolom disusun vertikal.
- [ ] Teks normal memiliki kontras minimal 4.5:1 dan teks besar minimal 3:1.
- [ ] Batas kontrol yang diperlukan untuk mengenali kontrol memiliki kontras minimal 3:1.
- [ ] Fokus terlihat pada latar terang dan gelap.
- [ ] Target interaksi dirancang minimal 44 × 44 px sebagai pedoman.
- [ ] Informasi penting memiliki teks atau indikator tambahan selain warna.
- [ ] Rencana implementasi mencatat urutan fokus, nama aksesibel, dan reduced motion.

Pengujian keyboard nyata, pembaca layar, dan zoom browser dilakukan saat implementasi tersedia. Prototype Penpot membantu meninjau rancangan state dan alur.

## 7. Skenario review

| Skenario | Yang diperiksa |
| --- | --- |
| Recruiter membuka halaman | Peran terlihat dan proyek mudah ditemukan |
| Pengunjung memilih proyek | Detail sesuai proyek dan tersedia jalur kembali |
| Calon klien mencari kontak | Email dan profil profesional mudah ditemukan |
| Pengunjung mobile membuka menu | State dan tujuan navigasi jelas |
| Proyek tanpa URL publik | Aksi yang tidak tersedia disembunyikan |
| Pengunjung membaca pengalaman | Periode, jabatan, dan kontribusi mudah dipindai |

## 8. Tingkat temuan

| Tingkat | Arti | Tindakan |
| --- | --- | --- |
| P0 | Alur utama terhalang, konten terpotong, kontras gagal, atau klaim palsu | Perbaiki sebelum handoff |
| P1 | Hierarki membingungkan atau komponen tidak konsisten | Perbaiki atau catat pengecualian yang disetujui |
| P2 | Penyempurnaan visual kecil | Catat dan prioritaskan sesuai dampak |

## 9. Catatan temuan

Gunakan satu baris per temuan. Sertakan tautan frame atau screenshot sebagai bukti.

| ID | Frame dan bukti | Temuan dan dampak | Prioritas | Perbaikan | Status |
| --- | --- | --- | --- | --- | --- |
| D01 | 01 Foundations, 04 Introduction | Token dokumen sebelumnya berbeda dari ukuran dan susunan hero pada frame | P1 | DESIGN.md diselaraskan dengan frame | Diperbaiki |
| D02 | 06 Projects, 08 Skills & Tools | Kartu dan kelompok pada frame perlu tercermin di dokumen | P1 | Struktur bento dan kelompok pill diselaraskan | Diperbaiki |

Status yang digunakan ialah Belum diperiksa, Terbuka, Diperbaiki, Terverifikasi, atau Pengecualian disetujui.

## 10. Kriteria selesai

- Semua P0 telah diperbaiki dan diverifikasi ulang.
- P1 telah ditutup atau memiliki alasan pengecualian yang disetujui.
- Frame desktop dan mobile serta alur utama memiliki bukti review.
- Konten sementara diberi label dan daftar aset yang perlu persetujuan tersedia.
- Keputusan visual dan state komponen tercatat untuk handoff.
