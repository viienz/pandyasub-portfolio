# PRD — PandyaSub Portfolio Website
### (Master PRD — Siap Eksekusi Penuh via Antigravity)

---

## 1. Project Overview

**Nama Project/Brand:** PandyaSub
**Tipe:** Personal portfolio website — Software Developer dengan spesialisasi tambahan di QA & Security
**Tujuan:** Website ini adalah alat utama untuk melamar posisi Software Developer (dan secara sekunder QA), menampilkan 4 project unggulan secara detail, dengan visual modern-2026 (motion-first, elegant, dark-themed) yang membedakan dari portofolio developer pada umumnya.

**Instruksi untuk AI Agent (Antigravity):** Bangun website ini SECARA PENUH — struktur folder, komponen, styling, animasi, dan konten — berdasarkan spesifikasi di bawah. Gunakan konten yang sudah disediakan sebagai default (bukan placeholder lorem ipsum), karena ini akan langsung dipakai dan disesuaikan manual setelah generate.

---

## 2. Tech Stack (Rekomendasi)

| Layer | Rekomendasi | Alasan |
|---|---|---|
| Framework | **Next.js (App Router)** | SEO-friendly, mendukung route transitions native, industry standard 2026 |
| Styling | **Tailwind CSS** dengan custom theme config | Cepat, konsisten, mudah di-maintain saat edit manual nanti |
| Animasi | **Framer Motion** (untuk komponen React) + **native CSS View Transitions API** (untuk page/section transitions) | Kombinasi ini yang paling relevan untuk tren animasi 2026 — smooth, performant, tidak berat |
| Icon | **Lucide Icons** | Ringan, konsisten, banyak dipakai stack modern |
| Font | Google Fonts (lihat section Typography) | Free, mudah di-load |
| Deployment target | Vercel (asumsi, karena Next.js) | Bisa disesuaikan nanti |

Jika Antigravity punya preferensi stack lain yang lebih optimal untuk hasil akhirnya, boleh disesuaikan — tapi prioritas tetap: **komponen modular, animasi smooth & tidak berat, mobile-first responsive.**

---

## 3. Brand Identity

### 3.1 Nama & Navbar
- Brand name di navbar: **PandyaSub**
- Ditampilkan di kiri navbar, bisa styled sebagai wordmark (font bold, letter-spacing sedikit lebar) — tidak perlu logo icon, teks saja sudah cukup untuk versi ini

### 3.2 Color Palette — "Fiery Arctic Midnight"

| Nama | Hex | Role |
|---|---|---|
| **Ivory** | `#f6f7eb` | Warna teks utama di atas background gelap, dan warna background untuk section terang (kalau ada variasi) |
| **Fiery Terracotta** | `#e94f37` | **Accent color utama** — dipakai untuk CTA button, highlight text, hover states, garis aksen, badge aktif |
| **Gunmetal** | `#393e41` | **Background utama** (dark theme) — juga dipakai untuk card background dengan sedikit variasi shade (lighter/darker gunmetal) |

**Usage mapping:**
- Background utama halaman: Gunmetal (`#393e41`) atau shade lebih gelap turunannya
- Teks utama/heading: Ivory (`#f6f7eb`)
- Teks sekunder/muted: Ivory dengan opacity ~70%
- CTA primary button, link hover, active nav indicator, highlight kata dalam heading: Fiery Terracotta (`#e94f37`)
- Card/section background alternatif: Gunmetal shade lebih terang (misal `#4a5054`) untuk membedakan layer/depth
- Border/divider halus: Ivory dengan opacity rendah (~10-15%)

**Catatan tambahan:** karena Terracotta itu warna hangat & mencolok, gunakan SECARA SELEKTIF (untuk CTA, accent, highlight) — jangan dominan di seluruh halaman, biar tetap terasa elegan bukan norak. Rasio yang disarankan: Gunmetal 60%, Ivory 30%, Terracotta 10% (accent).

### 3.3 Typography
- **Heading font:** sesuatu yang bold & modern dengan karakter kuat — rekomendasi: `Space Grotesk`, `Clash Display`, atau `General Sans` (kalau tersedia via Google Fonts/Fontshare)
- **Body font:** sans-serif yang clean & readable — rekomendasi: `Inter` atau `Manrope`
- **Hierarchy:** ikuti tren 2026 "exaggerated hierarchy" — heading utama (misal di Hero) dibuat besar & bold secara dramatis, sementara body text tetap kecil & halus, menciptakan kontras visual yang menarik perhatian

---

## 4. Animasi & Interaksi (2026 Trend-Aligned)

Ini adalah pembeda utama supaya website tidak terasa generic. Terapkan animasi berikut:

### 4.1 Page/Section Transitions
- Gunakan **View Transitions API** (native browser) atau Framer Motion `AnimatePresence` untuk transisi halus saat berpindah antar halaman (misal dari Home ke Project Detail) — efek fade + slight slide/scale, durasi 300-500ms
- Saat scroll antar section di halaman utama (Hero → About → Skills → Projects → Contact), gunakan **scroll-reveal animation**: elemen fade-in + translate-Y sedikit (misal 20-30px) saat masuk viewport, menggunakan Intersection Observer

### 4.2 Micro-interactions ("animate to mimic the physical world" — tren 2026)
- Button: efek "pressable" — sedikit scale-down (0.97) saat diklik, dengan transition smooth
- Card project: hover effect subtle — elevate sedikit (translateY negatif kecil) + soft glow/shadow dengan warna Terracotta di border saat hover
- Link/nav item: underline animasi yang "grow" dari kiri ke kanan saat hover, bukan langsung muncul

### 4.3 Hero Section — Kinetic Typography
- Nama/tagline di Hero bisa punya animasi masuk yang staggered (kata per kata atau huruf per huruf muncul dengan delay singkat) saat halaman pertama kali load
- Opsional: efek "reveal" dengan mask/clip-path animation untuk headline utama

### 4.4 Projects Section
- Saat card project di-hover, thumbnail bisa punya efek zoom-in halus (scale 1.05) di dalam container yang overflow-hidden
- Transisi dari list project ke halaman detail project: gunakan **shared element transition** kalau memungkinkan (thumbnail di card "membesar" jadi hero image di halaman detail) — signature moment yang sesuai tren 2026, tapi kalau terlalu kompleks untuk stack yang dipakai, fallback ke fade transition biasa

### 4.5 Performance Guardrail (WAJIB)
- Semua animasi harus tetap performant — hindari animasi yang trigger reflow berat
- Gunakan `prefers-reduced-motion` media query untuk menghormati preferensi user yang sensitif terhadap motion
- Animasi adalah "seasoning", bukan main course — jangan sampai mengganggu keterbacaan konten atau memperlambat loading

---

## 5. Site Architecture (Sitemap)

```
/ (Home — single page scroll, berisi: Hero, About, Skills, Projects preview, Contact)
/projects/jadwalmain (halaman detail)
/projects/ngajiyuk (halaman detail)
/projects/mindcraft (halaman detail)
/projects/kurir-kilat (halaman detail)
```

Navbar mengarahkan ke anchor section di homepage (#about, #skills, #projects, #contact), kecuali klik card project yang mengarahkan ke halaman detail terpisah.

---

## 6. Detailed Page/Section Specs

### 6.1 Navbar
- Sticky/fixed top, background semi-transparent dengan blur (backdrop-blur) saat di-scroll, solid Gunmetal saat di top
- Kiri: "PandyaSub" (wordmark)
- Kanan: About, Skills, Projects, Contact (anchor links)
- Mobile: hamburger menu, slide-in dari kanan atau dropdown, dengan animasi smooth

### 6.2 Hero Section
- Full height (100vh atau mendekati)
- Heading besar (kinetic typography, lihat section 4.3): **"Building resilient systems, from code to architecture."** (atau variasi serupa — boleh disesuaikan)
- Sub-heading: "Informatics student focused on Software Development, with a strong interest in QA & Security."
- 2 CTA buttons: **"View Projects"** (primary, filled Terracotta) dan **"Get in Touch"** (secondary, outline Ivory)
- Background: bisa polos Gunmetal dengan subtle noise/grain texture (tren 2026: texture di dark mode), atau grid pattern halus

### 6.3 About Section
- Heading: "About Me"
- Content: "I'm an Informatics student at Universitas Islam Indonesia (UII), Yogyakarta, with academic focus spanning software testing, digital forensics, professional ethics, and mobile/web development. My career direction leans toward QA and cybersecurity, with a long-term goal of becoming a SOC Analyst."
- Layout: text block dengan max-width terbatas (agar readable), bisa disandingkan dengan elemen visual sederhana (misal garis aksen Terracotta di sisi kiri paragraf)

### 6.4 Skills Section
- Heading: "Skills & Toolbox"
- 2 kolom (stack di mobile):
  - **Development:** PHP, Kotlin, C#, JavaScript, Jetpack Compose, Bootstrap 5, MySQL, Firebase
  - **Testing & Security:** Black Box Testing, Playwright, Burp Suite, Digital Forensics, Equivalence Partitioning, Boundary Value Analysis
- Style: badge/pill dengan border Ivory tipis, background transparent, berubah jadi solid Terracotta saat hover

### 6.5 Projects Section (Preview — di homepage)
- Heading: "Featured Work"
- Subtitle: "A selection of things I've built and tested."
- Grid 2 kolom (1 kolom mobile), 4 card:

**Card 1 — JadwalMain**
- Tagline: "Sports field booking system with automated & security testing"
- Badge: PHP · MySQL · Bootstrap 5
- Tombol: Watch Demo, GitHub

**Card 2 — NgajiYuk**
- Tagline: "Offline-first Quran reading habit tracker for Android"
- Badge: Kotlin · Jetpack Compose · Firebase
- Tombol: Watch Demo, GitHub

**Card 3 — MindCraft**
- Tagline: "Multi-role online course management platform"
- Badge: PHP · MySQL
- Tombol: Watch Demo, GitHub

**Card 4 — Kurir Kilat**
- Tagline: "2D top-down stealth adventure game (Unity)"
- Badge: Unity · C# · Pixel Art
- Tombol: Watch Demo, GitHub

Klik pada card (bukan tombol) → navigasi ke halaman detail project (`/projects/[slug]`).

### 6.6 Project Detail Pages (4 halaman terpisah)

Gunakan struktur yang SAMA untuk keempatnya, isi konten sesuai data di bawah:

**Struktur tiap halaman:**
1. Hero image/screenshot besar (placeholder image untuk sekarang)
2. Judul project + tagline
3. Section "Overview" — deskripsi masalah & solusi
4. Section "Tech Stack" — badge list
5. Section "Key Features" — bullet list
6. Section "Highlights" — poin yang membedakan (testing/architecture/kontribusi)
7. Tombol besar: "Watch Demo" & "View on GitHub"
8. Navigasi "Next Project" di bagian bawah (link ke project berikutnya dalam urutan)

**Data konten per project:**

#### `/projects/jadwalmain`
- Overview: Sistem booking lapangan olahraga online (Futsal, Badminton, Basket, Padel, Mini Soccer) yang mencegah konflik jadwal secara otomatis. Jam operasional 08:00-23:00, durasi booking 1-5 jam.
- Tech Stack: PHP Native, MySQL, Bootstrap 5, JavaScript, Laragon (local server)
- Key Features: Registrasi & login user, booking dengan validasi jadwal otomatis, riwayat booking & status, dashboard admin (statistik, kelola lapangan, kelola booking, data user)
- Highlights: Diuji dengan Black Box Testing (Equivalence Partitioning, Boundary Value Analysis, State Transition Testing, All Pair Testing, Fuzzing) mencakup 6 modul fungsional. Dilengkapi automated testing dengan Playwright (Python, Page Object Model, pytest), serta eksplorasi security testing (Burp Suite, sqlmap).

#### `/projects/ngajiyuk`
- Overview: Aplikasi Android untuk membantu konsistensi (istiqomah) membaca Al-Qur'an, dengan fokus manajemen target dan gamifikasi, didukung arsitektur offline-first.
- Tech Stack: Kotlin, Jetpack Compose (Material Design 3), MVVM + Repository Pattern, Hilt, Room Database, Firebase Firestore, Firebase Auth, Coroutines & Flow
- Key Features: Smart target calculation (khatam date → beban harian otomatis), progress tracking per surah, focus timer mode ibadah, gamifikasi (day streak & badges), analytics (weekly graph, activity heatmap), header dinamis sesuai waktu sholat
- Highlights: Arsitektur Hybrid Offline-First — Room Database sebagai single source of truth di klien, auto-sync ke Firestore via background worker saat koneksi tersedia. UI layer hanya observe data lokal, tidak pernah request langsung ke cloud.

#### `/projects/mindcraft`
- Overview: Sistem manajemen kursus online dengan 3 role berbeda (Mentor, Mentee, Admin), dilengkapi fitur transaksi pembayaran.
- Tech Stack: PHP Native (tanpa framework), MySQL, HTML, CSS, JavaScript
- Key Features: Registrasi & dashboard terpisah untuk mentor/mentee, login admin dengan akses kelola sistem, form pembayaran dengan pencatatan otomatis ke tabel transactions
- Highlights: Desain sistem dengan 3 role, permission, dan flow yang berbeda dalam satu platform terintegrasi.

#### `/projects/kurir-kilat`
- Overview: Game 2D Top-Down Stealth Adventure bergaya pixel art. Pemain berperan sebagai kurir tanpa senjata yang mengantar paket melewati desa penuh preman, menghindari vision cone musuh, memilih rute, dan mengelola risiko untuk mengumpulkan uang membeli tiket ke kota impian.
- Tech Stack: Unity, C#, Pixilart, Git/GitHub Desktop
- Key Features: Mekanisme stealth berbasis vision cone musuh, sistem ekonomi in-game, audio adaptif (musik santai/panik sesuai situasi)
- Highlights: Proyek tim (3 orang) untuk mata kuliah Pengembangan Game. Kontribusi pribadi: seluruh aset visual pixel art (karakter, tilemap desa, environment, animasi), desain UI (Main Menu, Pause Menu, Settings, Dialog System), kontribusi ke gameplay mechanic & integrasi audio adaptif, serta testing & debugging hingga build final (.exe).
- Catatan: Repository belum tersedia — tombol GitHub bisa ditampilkan sebagai "Coming Soon" (disabled state) untuk project ini sampai repo di-push.

### 6.7 Contact / Footer
- Heading: "Get in Touch"
- Subtitle: "Feel free to reach out via email or connect with me on LinkedIn and GitHub."
- 3 link/icon: Email, LinkedIn, GitHub (styled sebagai icon button dengan hover accent Terracotta)
- Footer bawah: "© 2026 PandyaSub. All rights reserved." — minimal, kecil, muted

---

## 7. Responsive Behavior

- **Mobile-first approach** — desain dan animasi harus tetap smooth di HP, bukan cuma desktop
- Breakpoint standar Tailwind (sm, md, lg, xl) cukup memadai
- Navbar collapse ke hamburger di bawah `md`
- Grid Projects: 2 kolom di desktop/tablet landscape, 1 kolom di mobile
- Skills section: 2 kolom di desktop, stack vertikal di mobile
- Pastikan touch target (button, link) cukup besar untuk mobile (minimal 44x44px area klik)

---

## 8. Accessibility & Performance

- Kontras warna Ivory di atas Gunmetal harus memenuhi WCAG AA minimum
- Semua image punya `alt` text deskriptif
- Animasi menghormati `prefers-reduced-motion`
- Lazy-load image (terutama screenshot project) untuk performa loading
- Semantic HTML (nav, main, section, footer) untuk SEO & accessibility
- Font-loading dioptimasi (font-display: swap) agar tidak blocking render

---

## 9. Assets yang Dibutuhkan (Placeholder untuk sekarang)

- Screenshot/GIF tiap project (4 buah) — akan di-upload manual nanti, gunakan placeholder image dengan aspect ratio yang jelas (misal 16:9) untuk sekarang
- Link YouTube (unlisted) untuk tombol "Watch Demo" tiap project — gunakan placeholder link/anchor untuk sekarang, akan diisi manual
- Link GitHub repo tiap project — gunakan placeholder link untuk sekarang

---

## 10. Out of Scope (Versi ini)

- Tombol/link "Live Demo" (belum ada project yang di-deploy)
- Dark/light mode toggle (site full dark-theme by default)
- Blog/artikel section
- Contact form dengan backend (cukup mailto/social links dulu)

---

## 11. Instruksi Eksekusi untuk Antigravity

1. Setup project Next.js + Tailwind CSS, konfigurasi custom theme dengan color palette di Section 3.2
2. Bangun komponen reusable dulu: Navbar, Button (primary/secondary), Badge, ProjectCard, SectionHeading
3. Bangun homepage dengan urutan section: Navbar → Hero → About → Skills → Projects Preview → Contact/Footer
4. Implementasikan animasi sesuai Section 4 (scroll-reveal, hover micro-interactions, kinetic typography di Hero)
5. Bangun 4 halaman detail project (`/projects/[slug]`) dengan struktur & konten dari Section 6.6
6. Implementasikan page transition antara homepage dan halaman detail project
7. Pastikan seluruh halaman responsive & accessible sesuai Section 7 & 8
8. Gunakan konten yang sudah disediakan (bukan lorem ipsum) — user akan edit manual setelah generate untuk fine-tuning
