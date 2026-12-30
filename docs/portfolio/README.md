# Dokumentasi portofolio ABW

## Acuan kerja

- Penpot ABW Portfolio — Design System adalah acuan visual final untuk komposisi, token, ukuran, dan state.
- PRD.md menetapkan lingkup dan urutan section.
- DESIGN.md mencatat token dan arah visual Penpot.
- DESIGN_PLAN.md dan DESIGN_REVIEW.md mengatur handoff serta review desain.
- TECHNICAL_SPEC.md menetapkan SvelteKit, TypeScript, CSS, JSON, dan adapter-static.
- CONTENT_SPEC.md mengatur skema data dan publikasi.
- IMPLEMENTATION_PLAN.md mengatur tahapan migrasi. TEST_PLAN.md mengatur verifikasi dan rilis.
- Kebutuhan multilingual tercatat di PRD.md, sumber terjemahan di CONTENT_SPEC.md, dan routing serta SEO di TECHNICAL_SPEC.md.

Inventaris awal dan referensi commit tersedia di [PREPARATION.md](PREPARATION.md).

## Keputusan penyelarasan

- Urutan section dan navbar mengikuti PRD, yaitu Introduction, About Me, Skills & Tools, Work Experience, Projects, dan Contact.
- Introduction dan About Me memenuhi minimal satu layar bersama navbar.
- Introduction dan Contact rata tengah dengan gradien gelap dan grid putih 10%.
- Projects memakai bento dan modal. Skills memakai kartu kelompok dan pill.
- Token dan ukuran mengikuti frame Penpot final. Jika ada perubahan desain, perbarui DESIGN.md dan catat temuan di DESIGN_REVIEW.md.
- Konten dan izin aset yang belum terverifikasi perlu dikonfirmasi sebelum publikasi.
- Branch pengembangan adalah feature/portfolio-redesign.
- Status implementasi dicatat di [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md). Pengujian dan gerbang rilis dicatat di [TEST_PLAN.md](TEST_PLAN.md).
- Aturan kenaikan versi otomatis dan langkah penanganan rilis tersedia di [VERSIONING.md](VERSIONING.md).
