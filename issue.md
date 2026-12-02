# Issue: Inisialisasi Project Backend (Bun + ElysiaJS + Drizzle + MySQL)

## 1. Ringkasan & Tujuan
Membuat project backend baru di root folder ini menggunakan **Bun** sebagai runtime, **ElysiaJS** sebagai web framework, dan **Drizzle ORM** yang terhubung ke database **MySQL**.

Dokumen ini berisi panduan high-level agar programmer atau agent implementasi dapat langsung mengeksekusi setup project dengan struktur yang rapi dan siap dikembangkan.

---

## 2. Tech Stack & Dependency
- **Runtime & Package Manager**: Bun
- **Web Framework**: `elysia`
- **ORM & Migration Tool**: `drizzle-orm` dan `drizzle-kit` (dev dependency)
- **Database Driver**: Driver MySQL yang kompatibel dengan Drizzle & Bun (misalnya `mysql2`)
- **Database**: MySQL

---

## 3. Rencana Implementasi (High-Level)

### Tahap 1: Inisialisasi Project & Environment
- Inisialisasi project baru menggunakan Bun (`bun init`) di direktori kerja saat ini.
- Pastikan konfigurasi TypeScript (`tsconfig.json`) sesuai dengan kebutuhan Bun dan ElysiaJS.
- Siapkan file `.env.example` dan `.env` untuk menyimpan kredensial/URL koneksi MySQL serta konfigurasi port server.
- Perbarui `.gitignore` agar tidak melacak `node_modules`, `.env`, dan artefak build.

### Tahap 2: Instalasi Dependency
- Install dependency utama: `elysia`, `drizzle-orm`, dan driver MySQL (`mysql2`).
- Install dev dependency yang dibutuhkan untuk migrasi/tooling: `drizzle-kit` (serta types yang diperlukan jika ada).

### Tahap 3: Struktur Folder
Buat struktur direktori yang modular di dalam `src/`, misalnya:
- `src/index.ts` — Entrypoint aplikasi & inisialisasi server ElysiaJS.
- `src/db/` — Koneksi database MySQL, inisialisasi instance Drizzle, dan definisi schema (`schema.ts`).
- `src/routes/` — Pemisahan endpoint/routing agar mudah dikembangkan.

### Tahap 4: Setup Database (Drizzle & MySQL)
- Buat konfigurasi `drizzle.config.ts` di root project yang mengarah ke file schema dan folder output migrasi.
- Setup koneksi pool/client MySQL dan export instance Drizzle di `src/db/`.
- Buat minimal satu contoh schema tabel awal (misal: `users` atau `health_logs`) untuk memvalidasi setup ORM.
- Tambahkan script di `package.json` untuk menjalankan proses Drizzle (generate, migrate/push, studio).

### Tahap 5: Setup Server ElysiaJS
- Inisialisasi aplikasi ElysiaJS pada `src/index.ts` dengan port dari environment variable (default misal `3000`).
- Sediakan endpoint dasar untuk verifikasi:
  - `GET /` — Info singkat status API.
  - `GET /health` — Health check yang juga memverifikasi koneksi ke MySQL berjalan normal.
- Tambahkan script `dev` dan `start` di `package.json`.

### Tahap 6: Verifikasi
- Jalankan server secara lokal dan pastikan tidak ada error kompilasi/runtime.
- Uji endpoint `/health` untuk memastikan ElysiaJS dan koneksi Drizzle + MySQL berfungsi.
- Pastikan perintah migrasi/push Drizzle dapat berjalan tanpa error (jika instance MySQL sudah tersedia).

---

## 4. Acceptance Criteria (Kriteria Selesai)
- [ ] Project berhasil diinisialisasi dengan Bun dan memiliki `package.json` serta `tsconfig.json` yang valid.
- [ ] Seluruh dependency (`elysia`, `drizzle-orm`, `drizzle-kit`, dan driver MySQL) terinstall dengan baik.
- [ ] Konfigurasi `.env.example` tersedia untuk variabel database dan port.
- [ ] Koneksi Drizzle ke MySQL dan `drizzle.config.ts` sudah terkonfigurasi dengan struktur folder yang rapi.
- [ ] Server ElysiaJS dapat dijalankan (`bun run dev`) dan endpoint `/health` merespons dengan benar.
