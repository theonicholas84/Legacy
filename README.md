# Legacy v0.2 • Sumatra, 1600

Ekstrak ZIP dan buka dist/index.html di browser desktop. Untuk pengembangan gunakan Node.js 22.12+, npm ci lalu npm run dev. Jalankan npm run build untuk membuat ulang dist. Vite menyalin berkas klasik dalam public tanpa membundelnya. Peringatan bundling skrip klasik dan CSS relatif dapat muncul. Semua aset lokal disertakan. Gunakan HTTPS atau localhost agar service worker bisa menyimpan permainan untuk penggunaan luring.

Data versi 0.1 tidak kompatibel dengan 17 wilayah versi ini. Slot simpan v0.2 terpisah. Muat hanya JSON yang diekspor sendiri. Simpan manual lewat Menu. Ekspor sebelum berpindah perangkat.

## Mulai
1. Pilih kampanye baru. Bangun sawah di Toba lalu tekan ▶. Proyek selesai setelah tiga bulan. Klik Sumatra untuk melihat seluruh pulau. Perbesar dengan roda tetikus, dua jari atau tombol +. Atlas menyediakan akses langsung ke zona kecil.
2. Ketuk Masyarakat untuk melihat provinsi terpilih. Angka atas berlaku untuk gabungan anggota kecuali kas yang tampil untuk Toba. Di panel lokal, kas digunakan untuk proyek setempat. Laju demografi pertama tersedia setelah 30 hari. Klik indikator untuk mengunci dan menjeda waktu. Tekan Escape atau ketuk peta untuk melanjutkan.
3. Kirim utusan ke Karo dan Mandailing. Perdagangan perlu relasi 45. Syarat musyawarah ialah dagang, relasi 70, legitimasi 55, kesetiaan 50, serta jaminan otonomi untuk Karo. Setelah enam bulan syarat dicek kembali. Bangun pasar untuk menaikkan upah dan balai pengobatan untuk menekan kematian. Buka Jurnal untuk syarat kerajaan.
4. Kelahiran dan kematian menggunakan laju tahunan per seribu, dibagi 12 dengan sisa pecahan disimpan. Setiap bulan warga dapat berpindah ke satu tujuan yang lebih menarik. Total penduduk akhir sama dengan populasi awal ditambah kelahiran, dikurangi kematian, ditambah migrasi neto. Model memakai 56% angkatan kerja dan lima pekerjaan agregat. Perubahan ukuran angkatan kerja dialokasikan ke pekerja umum sebelum alih profesi. Upah adalah indeks simulasi, belum ada usia individu atau neraca rumah tangga.

## Cakupan sejarah dan peta
Skenario alternatif. Balige, pemimpin, tiga provinsi Toba, Karo dan Mandailing serta semua nilai adalah pilihan desain. Zona politik menunjukkan perkiraan regional di sekitar titik acuan. Jarak ke pusat dan variasi prosedural menentukan batas. Warna tidak menyatakan batas negara yang disurvei. Pasai ditampilkan sebagai daerah dalam lingkup Aceh. Aru adalah kawasan perebutan pengaruh. Siak dan Kampar melambangkan kawasan sungai. Lampung mewakili jaringan lada yang terhubung ke Banten. Tidak semua zona adalah negara merdeka. Pesisir dan pulau sekitar menjadi latar. Danau Toba digambar skematis. Hanya tiga provinsi kampanye dapat diintegrasikan. Empat belas zona luar untuk perdagangan dan migrasi. Diplomasi dan migrasi disederhanakan tanpa simulasi penuh negara bawahan.

- Anthony Reid, Southeast Asia in the Age of Commerce 1450–1680, vol. 1 (1988), Map 2, Political centres in Southeast Asia, c. 1600. https://repository.uinsaizu.ac.id/31156/1/Anthony%20Reid%20-%20Southeast%20Asia%20in%20the%20Age%20of%20Commerce%2C%201450-1680_%20The%20Lands%20Below%20the%20Winds-Yale%20Univ%20Press%20%281988%29.pdf#page=28
- Peta lada Banten abad XVI–XVII, Walennae, gambar 1. https://walennae.unhas.ac.id/index.php/walennae/article/download/711/561/1879#page=4
- Aceh conflict resolution lessons learned and the future of Aceh, bagian riwayat Pasai. https://calhoun.nps.edu/server/api/core/bitstreams/d0c4b916-3b19-4e07-ba5a-59a8a46ddf92/content#page=29
- Garis pantai Natural Earth 1:10m, domain publik via world-atlas land-10m. Data disaring dan dibulatkan di public/geo.js. https://www.naturalearthdata.com/

## Pengujian
npm test menjalankan dua simulasi deterministik 240 bulan dari 1600. Uji pasif berakhir dengan 2.934 warga Toba. Uji aktif membangun pertanian, pasar dan layanan kesehatan, menjalin dagang, lalu menggabungkan tiga provinsi. Hasil akhir 21.193 warga anggota, tujuh bab, stabilitas 97,1. Angka akhir kedua uji mencakup wilayah berbeda. Pengujian memeriksa keseimbangan migrasi, identitas penduduk, jumlah angkatan kerja, rentang harga dan kesejahteraan, stok, kas, dan serialisasi JSON. Keputusan diplomasi agen uji dimasukkan langsung dalam model. Hasil ini tidak menjamin keseimbangan setiap strategi.
## GitHub dan Vercel
1. Buat repositori kosong di GitHub. Di folder yang memuat package.json jalankan perintah berikut setelah mengganti USER.
```
git init
git add .
git commit -m "Legacy 0.2"
git branch -M main
git remote add origin https://github.com/USER/legacy.git
git push -u origin main
```
2. Di Vercel pilih Add New → Project, hubungkan GitHub, pilih legacy lalu Import. Pilih Vite, direktori root proyek, build npm run build dan output dist. Klik Deploy. Buka URL HTTPS yang diberikan di Android. Muat sekali saat online. Saat memperbarui aset ubah nilai cache di public/sw.js.


Chromium headless 1440×900 dan 390×844. Mulai kampanye, bangun sawah, jalankan 5×, jeda, buka panel masyarakat dan peta Sumatra, buka tiga tingkat tooltip, tutup dengan Escape, simpan manual dan muat ulang. Belum diuji di Android fisik atau deployment Vercel.
