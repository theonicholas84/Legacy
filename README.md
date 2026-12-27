# Legacy • 0.1

Kampanye sejarah alternatif di Balige tahun 1600. Nama tokoh pendukung, peta skematis, afiliasi, angka dan peristiwa adalah rekaan permainan.

## Main langsung
Ekstrak ZIP lalu buka dist/index.html di Chrome desktop. Jalankan dari server untuk penyimpanan yang konsisten dan mode offline. Untuk pengembangan gunakan Node 22.12+ dan jalankan npm ci lalu npm run dev. Untuk produksi jalankan npm run build. Skrip klasik public disalin langsung ke dist oleh Vite, sehingga pesan bahwa skrip tidak dibundel dapat diabaikan.

## Cara bermain
Mulai kampanye, bangun sawah, klik ▶. Satu bulan 30 hari. Tutup panel dengan × untuk melihat peta. Geser untuk bergerak, gunakan roda atau dua jari untuk zoom. Pilih huta, kirim utusan setiap dua bulan sampai relasi 45, sepakati perdagangan, jamin otonomi bila diminta. Pada relasi 70, kesetiaan 50 dan legitimasi 55, mulai musyawarah enam bulan. Ikuti Jurnal dan periksa Kabar. Klik angka bertanda ⓘ dan istilah di dalamnya. Escape menutup rincian. Menu menyimpan satu slot manual. Gunakan ekspor JSON sebelum berpindah browser atau alamat. Impor hanya arsip sendiri melalui Muat permainan.

## GitHub dan Vercel
1. Buat repositori kosong di GitHub. Di folder yang memuat package.json jalankan perintah berikut setelah mengganti USER.
```
git init
git add .
git commit -m "Legacy 0.1"
git branch -M main
git remote add origin https://github.com/USER/legacy.git
git push -u origin main
```
2. Di Vercel pilih Add New → Project, hubungkan GitHub, pilih legacy lalu Import. Pilih Vite, direktori root proyek, build npm run build dan output dist. Klik Deploy. Buka URL HTTPS yang diberikan di Android. Muat sekali saat online. Saat memperbarui aset ubah nilai cache di public/sw.js.

## Pengujian
npm test menjalankan dua skenario deterministik 7.200 hari, pasif dan diplomasi aktif. Memeriksa rentang populasi lokal, harga, kas dan stok setiap bulan, serialisasi JSON tahun ke-10, pembangunan pasar NPC dan penyelesaian tujuh bab pada skenario aktif. Tahun 1620 skenario aktif mencapai 10 anggota dan 17.449 jiwa. Agen uji memasukkan keputusan diplomasi langsung ke simulasi. Hasil ini belum membuktikan keseimbangan untuk semua strategi.

## Batas versi
Ekonomi agregat per huta berfokus pada beras dan kayu. Belum ada simulasi profesi, hukum, perang, suksesi, teknologi, mode agama dan budaya atau potret. Event memakai jadwal sederhana. Kas dan reputasi mudah terakumulasi setelah penyatuan. Tidak ada server akun.

Uji Chromium headless pada 1280×760 dan 390×844 melalui dist/index.html mencakup mulai kampanye, konstruksi sawah tiga bulan pada 5×, jeda, tooltip tiga tingkat, Escape, simpan manual dan muat ulang. Belum diuji pada perangkat Android fisik atau Vercel.
