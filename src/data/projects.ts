export interface Project {
  slug: string;
  title: string;
  tagline: string;
  badges: string[];
  overview: string;
  keyFeatures: string[];
  highlights: string;
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  inDevelopment?: boolean;
}

export const projects: Project[] = [
  {
    slug: "jadwalmain",
    title: "JadwalMain",
    tagline: "Sports field booking system with automated & security testing",
    badges: ["PHP", "MySQL", "Bootstrap 5"],
    overview: "Sistem booking lapangan olahraga online (Futsal, Badminton, Basket, Padel, Mini Soccer) yang mencegah konflik jadwal secara otomatis. Jam operasional 08:00-23:00, durasi booking 1-5 jam.",
    keyFeatures: [
      "Registrasi & login user",
      "Booking dengan validasi jadwal otomatis",
      "Riwayat booking & status",
      "Dashboard admin (statistik, kelola lapangan, kelola booking, data user)"
    ],
    highlights: "Diuji dengan Black Box Testing (Equivalence Partitioning, Boundary Value Analysis, State Transition Testing, All Pair Testing, Fuzzing) mencakup 6 modul fungsional. Dilengkapi automated testing dengan Playwright (Python, Page Object Model, pytest), serta eksplorasi security testing (Burp Suite, sqlmap).",
    inDevelopment: true,
    githubUrl: "https://github.com/viienz/JadwalMain"
  },
  {
    slug: "ngajiyuk",
    title: "NgajiYuk",
    tagline: "Offline-first Quran reading habit tracker for Android",
    badges: ["Kotlin", "Jetpack Compose", "Firebase"],
    overview: "Aplikasi Android untuk membantu konsistensi (istiqomah) membaca Al-Qur'an, dengan fokus manajemen target dan gamifikasi, didukung arsitektur offline-first.",
    keyFeatures: [
      "Smart target calculation (khatam date → beban harian otomatis)",
      "Progress tracking per surah",
      "Focus timer mode ibadah",
      "Gamifikasi (day streak & badges)",
      "Analytics (weekly graph, activity heatmap)",
      "Header dinamis sesuai waktu sholat"
    ],
    highlights: "Arsitektur Hybrid Offline-First — Room Database sebagai single source of truth di klien, auto-sync ke Firestore via background worker saat koneksi tersedia. UI layer hanya observe data lokal, tidak pernah request langsung ke cloud.",
    imageUrl: "/images/ngajiyuk.png",
    demoUrl: "https://www.youtube.com/watch?v=diu2Gm5COqM",
    githubUrl: "https://github.com/viienz/NgajiTime"
  },
  {
    slug: "mindcraft",
    title: "MindCraft",
    tagline: "Multi-role online course management platform",
    badges: ["PHP Native", "MySQL", "HTML", "CSS", "JavaScript"],
    overview: "MindCraft is a web-based online learning platform with a freemium system, enabling mentors to create modular courses while mentees learn according to their interests. The platform emphasizes two-way interaction between mentors and mentees, supported by an AI chatbot and comprehensive analytics for every user role.",
    keyFeatures: [
      "Freemium course access with modular course creation for mentors",
      "AI-powered chatbot (\"MindBot\") for personalized course recommendations",
      "Two-way interaction between mentors and mentees",
      "Analytics dashboard available for all roles (mentee, mentor, admin)",
      "Payment/transaction flow for course enrollment"
    ],
    highlights: "Designed and built as a 4-person team project for an Informatics coursework at UII. My role focused on backend development and integrating the AI chatbot (MindBot) into the platform — from connecting the chatbot logic to the backend system to ensuring it delivers relevant course recommendations to users.",
    imageUrl: "/images/mindcraft.png",
    demoUrl: "https://www.youtube.com/watch?v=MWNLwo9uU10",
    githubUrl: "https://github.com/viienz/MindCraft-Project"
  },
  {
    slug: "kurir-kilat",
    title: "Kurir Kilat",
    tagline: "2D top-down stealth adventure game (Unity)",
    badges: ["Unity", "C#", "Pixel Art"],
    overview: "Game 2D Top-Down Stealth Adventure bergaya pixel art. Pemain berperan sebagai kurir tanpa senjata yang mengantar paket melewati desa penuh preman, menghindari vision cone musuh, memilih rute, dan mengelola risiko untuk mengumpulkan uang membeli tiket ke kota impian.",
    keyFeatures: [
      "Mekanisme stealth berbasis vision cone musuh",
      "Sistem ekonomi in-game",
      "Audio adaptif (musik santai/panik sesuai situasi)"
    ],
    highlights: "Proyek tim (3 orang) untuk mata kuliah Pengembangan Game. Kontribusi pribadi: seluruh aset visual pixel art (karakter, tilemap desa, environment, animasi), desain UI (Main Menu, Pause Menu, Settings, Dialog System), kontribusi ke gameplay mechanic & integrasi audio adaptif, serta testing & debugging hingga build final (.exe).",
    imageUrl: "/images/kurirkilat.png",
    demoUrl: "https://www.youtube.com/watch?v=cBv1NiED6Jg",
    githubUrl: "https://github.com/viienz/Kurir-kilat"
  }
];
