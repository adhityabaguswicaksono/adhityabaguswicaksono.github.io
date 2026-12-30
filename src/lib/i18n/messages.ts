import type { Locale } from './locale';

const en = {
  "navigation": {
    "home": "Home",
    "about": "About",
    "skills": "Skills",
    "experience": "Experience",
    "projects": "Projects",
    "contact": "Contact",
    "skip": "Skip to content",
    "homeLabel": "ABW home",
    "desktopLabel": "Main navigation",
    "mobileLabel": "Mobile navigation",
    "openMenu": "Open navigation menu",
    "closeMenu": "Close navigation menu",
    "languageLabel": "Language",
    "english": "English",
    "indonesian": "Bahasa Indonesia"
  },
  "sections": {
    "about": "About Me",
    "skills": "Skills & Tools",
    "experience": "Work Experience",
    "projects": "Projects",
    "contact": "Contact"
  },
  "actions": {
    "viewProjects": "View Projects",
    "contactMe": "Contact Me",
    "viewProject": "View project",
    "viewProjectLabel": "View project: {title}",
    "close": "Close",
    "closeProject": "Close project details",
    "backToTop": "Back to Top",
    "backToHome": "Back to home",
    "email": "Email",
    "emailMe": "Email me",
    "linkedin": "LinkedIn",
    "github": "GitHub"
  },
  "modal": {
    "information": "Project information",
    "overview": "Overview",
    "features": "Features",
    "layout": "Layout",
    "placeholder": "Image placeholder",
    "tools": "Tools"
  },
  "projectCard": {
    "portfolio": "PORTFOLIO"
  },
  "experience": {
    "present": "Present"
  },
  "status": {
    "maintenanceTitle": "Back soon.",
    "maintenanceDescription": "The portfolio is taking a short break for updates. Thanks for your patience.",
    "notFoundTitle": "Page not found.",
    "notFoundDescription": "The page you’re looking for may have moved. Head back to the portfolio to keep exploring.",
    "errorTitle": "Something went wrong.",
    "errorDescription": "An unexpected issue interrupted the page. Return to the portfolio and try again."
  },
  "seo": {
    "title": "Adhitya Bagus Wicaksono | Front End Web Developer & UI/UX Designer",
    "description": "Explore Adhitya Bagus Wicaksono’s portfolio of responsive web development, UI/UX design, UX research, projects, skills, and work experience.",
    "siteName": "Adhitya Bagus Wicaksono Portfolio",
    "imageAlt": "Adhitya Bagus Wicaksono, Front End Web Developer and UI/UX Designer",
    "twitterImageAlt": "Adhitya Bagus Wicaksono portfolio"
  }
};

type StringValues<T> = { [K in keyof T]: T[K] extends string ? string : StringValues<T[K]> };
export type Messages = StringValues<typeof en>;

const id: Messages = {
  "navigation": {
    "home": "Beranda",
    "about": "Tentang",
    "skills": "Keahlian",
    "experience": "Pengalaman",
    "projects": "Proyek",
    "contact": "Kontak",
    "skip": "Langsung ke konten",
    "homeLabel": "Beranda ABW",
    "desktopLabel": "Navigasi utama",
    "mobileLabel": "Navigasi mobile",
    "openMenu": "Buka menu",
    "closeMenu": "Tutup menu",
    "languageLabel": "Bahasa",
    "english": "English",
    "indonesian": "Bahasa Indonesia"
  },
  "sections": {
    "about": "Tentang Saya",
    "skills": "Keahlian & Alat",
    "experience": "Pengalaman Kerja",
    "projects": "Proyek",
    "contact": "Hubungi Saya"
  },
  "actions": {
    "viewProjects": "Lihat Proyek",
    "contactMe": "Hubungi Saya",
    "viewProject": "Lihat proyek",
    "viewProjectLabel": "Lihat proyek: {title}",
    "close": "Tutup",
    "closeProject": "Tutup detail proyek",
    "backToTop": "Ke Atas",
    "backToHome": "Kembali ke Beranda",
    "email": "Email",
    "emailMe": "Kirim Email",
    "linkedin": "LinkedIn",
    "github": "GitHub"
  },
  "modal": {
    "information": "Informasi proyek",
    "overview": "Ringkasan",
    "features": "Fitur",
    "layout": "Tampilan",
    "placeholder": "Gambar belum tersedia",
    "tools": "Alat"
  },
  "projectCard": {
    "portfolio": "PORTOFOLIO"
  },
  "experience": {
    "present": "Sekarang"
  },
  "status": {
    "maintenanceTitle": "Sebentar lagi kembali.",
    "maintenanceDescription": "Portofolio ini sedang diperbarui. Terima kasih sudah menunggu.",
    "notFoundTitle": "Halaman tidak ditemukan.",
    "notFoundDescription": "Halaman yang dicari mungkin sudah berpindah. Kembali ke beranda untuk menjelajahi portofolio.",
    "errorTitle": "Ada yang salah.",
    "errorDescription": "Halaman ini belum bisa dibuka. Silakan kembali ke portofolio dan coba lagi."
  },
  "seo": {
    "title": "Adhitya Bagus Wicaksono | Pengembang Web Front End & Desainer UI/UX",
    "description": "Jelajahi portofolio Adhitya Bagus Wicaksono yang mencakup pengembangan web responsif, desain UI/UX, riset UX, proyek, keahlian, dan pengalaman kerja.",
    "siteName": "Portofolio Adhitya Bagus Wicaksono",
    "imageAlt": "Adhitya Bagus Wicaksono, Pengembang Web Front End dan Desainer UI/UX",
    "twitterImageAlt": "Portofolio Adhitya Bagus Wicaksono"
  }
};

export const messages: Record<Locale, Messages> = { en, id };
