# LevelUp Mudah

Proyek latihan sederhana dan responsif untuk belajar Vue 3, Hono, REST API, Cloudflare Workers, dan Cloudflare D1.

## File utama
- `src/App.vue`: tampilan dan interaksi pengguna.
- `src/style.css`: desain responsif.
- `src/server/index.js`: backend Hono dan API.
- `schema.sql`: struktur tabel database.
- `wrangler.jsonc`: konfigurasi Cloudflare dan D1.

## Instalasi
1. Buka folder ini sebagai folder utama di VS Code.
2. Pastikan Node.js sudah terpasang.
3. Jalankan `npm install`.
4. Buat database: `npx wrangler d1 create levelup-db`.
5. Salin `database_id` hasil perintah ke `wrangler.jsonc`, ganti `ISI_DATABASE_ID_DI_SINI`.
6. Buat tabel lokal: `npm run db:local`.
7. Jalankan: `npm run dev`.

`npm run dev` membangun Vue lalu menjalankan Worker lokal. Jika mengubah tampilan, jalankan ulang perintah tersebut agar hasil build terbaru dipakai.

## Deploy
1. Buat tabel pada D1 online: `npm run db:remote`.
2. Jalankan `npm run deploy`.
3. Buka alamat Worker yang diberikan Wrangler.

## API
- `GET /api/health`: cek Hono.
- `GET /api/tasks`: baca daftar tugas.
- `POST /api/tasks`: tambah tugas.
- `PATCH /api/tasks/:id`: ubah status.
- `DELETE /api/tasks/:id`: hapus tugas.

Versi dasar ini sengaja belum memakai login, JWT, Zod, atau Drizzle agar alur CRUD mudah dipahami. Materi itu bisa ditambahkan setelah dasar Hono dan D1 berjalan.
