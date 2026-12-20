# Batang Smart Route
Website statis (HTML/CSS/JS) untuk GitHub Pages. Semua path relatif, tanpa server.

## Struktur
index.html, css/style.css, js/app.js, assets/images/ (v1.svg–v14.svg gambar pengganti)

## Mengganti gambar pengganti dengan foto asli
Simpan foto sebagai `assets/images/v1.jpg` ... `v14.jpg` (nama persis). Website otomatis memakai .jpg jika ada. Pastikan Anda berhak memakai fotonya.

## Menjalankan lokal (VS Code)
Buka folder, pasang ekstensi Live Server, klik kanan index.html > Open with Live Server. Atau cukup klik dua kali index.html.

## Panduan unggah ke GitHub Pages (Windows)
1. Buka https://github.com/signup dan buat akun (lewati jika sudah punya). Verifikasi email.
2. Ekstrak file ZIP: klik kanan > Extract All. Anda akan mendapat folder `batang-smart-route`.
3. Di GitHub, klik tombol **+** (kanan atas) > **New repository**.
4. Repository name: `batang-smart-route`. Pilih **Public**. Jangan centang README. Klik **Create repository**.
5. Di halaman repo kosong, klik link **uploading an existing file**.
6. Buka folder hasil ekstrak, tekan Ctrl+A di dalam folder (isi folder, bukan folder luarnya), lalu seret semua ke halaman GitHub. Pastikan folder `css`, `js`, `assets` ikut ter-upload dan file `index.html` berada di paling atas (root).
7. Tunggu semua file selesai, tulis pesan commit "Upload website", klik **Commit changes**.
8. Buka tab **Settings** > menu kiri **Pages**.
9. Di **Build and deployment**: Source = **Deploy from a branch**; Branch = **main**, folder = **/ (root)**; klik **Save**.
10. Tunggu 1–3 menit, muat ulang halaman Pages. Muncul tulisan "Your site is live at ...".
11. Link Anda: `https://USERNAME-GITHUB-ANDA.github.io/batang-smart-route/` . Bagikan link ini ke dosen dan teman.

## Memperbarui
Repo > Add file > Upload files, unggah file yang berubah, Commit. Tunggu 1–2 menit.

## Pemecahan masalah
- Halaman 404: pastikan index.html ada di root repo, bukan di dalam subfolder, dan Pages sudah di-Save.
- Tampilan tanpa gaya: folder css belum ter-upload.
- Perubahan tidak muncul: muat ulang keras (Ctrl+F5) atau tunggu beberapa menit.
