# Panduan pemasangan — Perbaikan loading + Arsip Project

## Isi paket
- Diubah: `index.html`, `album.html`, `pembayaran.html`, `admin.html`, `admin.js`, `script.js`, `robots.txt`, `logo-said.png` (2,9 MB -> 190 KB)
- Baru: `arsip.html`, `arsip.js`, `api/vault.js`, `vault.sql`
- Dihapus: `css2.css` (tidak terpakai)
- Link "Admin" di footer dihapus. **Simpan alamat `/admin` dan `/arsip` sebagai bookmark.**

## A. Pasang file ke website
1. Ekstrak zip ini. Di repo GitHub kamu, upload/timpa semua file (termasuk folder `api/`). Hapus `css2.css` dari repo.
2. Vercel otomatis deploy. (Langkah B-D harus selesai agar /arsip berfungsi, beranda sudah langsung membaik.)

## B. Backblaze B2 (penyimpanan file, 10 GB gratis, tanpa kartu)
1. Daftar di backblaze.com, pilih **B2 Cloud Storage**. Menurut Backblaze, akun gratis 10 GB tidak wajib kartu (info dari blog mereka 2022; jika sekarang diminta, kabari saya).
2. **Buckets -> Create a Bucket**. Nama unik (mis. `said-arsip-2026`), **Files in Bucket: Private**. Buat.
3. Di daftar bucket catat **Endpoint** (bentuk `s3.us-west-004.backblazeb2.com`).
4. **Application Keys -> Add a New Application Key**. Name: `arsip`, Allow access to: bucket tadi, Type: Read and Write. Catat **keyID** dan **applicationKey** (hanya tampil sekali).
5. **CORS**: buka bucket -> **Bucket Settings -> CORS Rules**, pilih "Share everything in this bucket with every origin" (aman, karena file tetap private dan butuh link bertanda tangan dari server).
   Jika nanti upload gagal dengan pesan CORS, kabari saya; ada cara cadangan (B2 CLI / `setup-cors`).

## C. Vercel — Environment Variables
Project -> Settings -> Environment Variables, tambahkan (Production):

| Name | Isi |
|---|---|
| `B2_KEY_ID` | keyID |
| `B2_APP_KEY` | applicationKey |
| `B2_BUCKET` | nama bucket |
| `B2_ENDPOINT` | endpoint (tanpa https://) |
| `ADMIN_EMAIL` | email akun admin yang dipakai login /admin |

Lalu **Deployments -> Redeploy** agar variabel terbaca.

## D. Supabase
1. SQL Editor -> New query -> paste isi `vault.sql`. **Ganti `GANTI_DENGAN_EMAIL_ADMIN` (2 tempat)** dengan email adminmu -> Run.
2. Authentication -> Sign In / Providers -> matikan **Allow new users to sign up** (supaya orang lain tidak bisa daftar).
3. Cek tabel `site_content`: role `anon` sebaiknya hanya boleh SELECT (tulis hanya untuk `authenticated`).

## E. Tes
1. Buka `/arsip`, login (akun yang sama dengan /admin).
2. Unggah: pilih foto thumbnail, isi judul, pilih file project kecil dulu -> Unggah.
3. Klik **Download**; file harus terunduh dengan nama aslinya.

## Cara pakai
- Thumbnail otomatis dibuat 16:9. Foto 9:16 / 4:5 / 1:1 diletakkan utuh di tengah, sisi kosong diisi blur / putih / hitam (pilih sendiri), atau mode "Penuh" untuk dipotong.
- Batas 100 MB per file. Kuota gratis B2 10 GB (cukup untuk 1-2 GB-mu).
- Edit = ubah judul/catatan/thumbnail. Hapus = hapus data dan file di B2.
- Keamanan: file di bucket private; link unduh/unggah hanya dibuat server setelah cek login + email admin, dan kedaluwarsa (30 menit upload, 10 menit download).
- Sebaiknya tetap simpan 1 salinan project penting di tempat lain.

## Soal beranda "default dulu"
Penyebab: data dari Supabase datang setelah halaman tampil (koneksi dari Indonesia butuh >0,6 detik). Sekarang konten terakhir disimpan di browser dan langsung dipakai, lalu diperbarui di belakang layar. Kunjungan pertama kali di perangkat baru tetap menunggu paling lama 1,8 detik. Perubahan di admin juga langsung tercermin di browser yang sama.
