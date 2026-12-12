# Undangan Tasyakuran Aqiqah Adrian

Website statis bertema **Biru Teddy**. HTML, CSS, dan JavaScript tanpa proses build, dependency paket, musik, foto, RSVP, database, atau formulir ucapan.

## Data final

- Anak: **Andi Adrian Alkahfi Muskar**, putra pertama, lahir 26 November 2026.
- Orang tua: **Andi Muh. Rifqi Muskar** dan **Nurul Latifah Nurdin**.
- Acara: **Rabu, 16 Desember 2026, 11.00–14.00 WITA (UTC+08:00)**.
- Tempat: **Royal Spring**, Jl. Tun Abdul Razak, Cluster Crystal Spring Blok D6 No. 26.
- Lokasi asli: https://maps.app.goo.gl/cdbvAT9gGqdKjvuR6. Redirect tautan mengarah ke koordinat **-5.186331, 119.481104**.
- Tanda kasih: **BCA 7890979348**, a.n. **ANDI MUH RIFQI MUSKAR**.
- WhatsApp: **6285159863880**, **Rifqy Muskar**.

## Preview

Buka `generator.html` langsung dari folder proyek untuk membuat undangan personal. Pilih departemen dan kosongkan nama untuk grup, atau isi nama beserta sapaannya untuk perorangan. Pilih **Salin tautan**, **Salin pesan**, atau **Pilih penerima di WhatsApp** untuk membuka draf. Pilih grup yang sesuai sebelum mengirim.

Tautan standar menggunakan nama lengkap agar bisa dipakai di versi lama. Setelah mengunggah versi baru, aktifkan **Gunakan tautan pendek** untuk memakai kode seperti `?to=finance-lt9` atau `?to=kak-alif-finance-lt9`. Sampul juga mengenali `?to=kak-alif-finance-lt.9` sebagai Kak Alif. Daftar departemen ada di `assets/guests.js`.

Generator lokal dan lembar pengiriman Excel tidak disertakan dalam ZIP publik. Untuk menerbitkan versi baru, gunakan seluruh isi `adrian-github-pages.zip`, termasuk `assets/guests.js`.

Buka `index.html`, atau jalankan `python scripts/preview.py` dari folder proyek, lalu buka `http://127.0.0.1:4173/adrian/`. Server preview hanya menyajikan halaman undangan dan aset publiknya.

Contoh nama tamu: `http://127.0.0.1:4173/?to=Bapak%20Adrian%20%26%20Keluarga`. Nama dibaca sebagai teks, bukan HTML. Tanpa parameter, sampul menampilkan “Tamu Undangan”.

## Publikasi GitHub Pages

Target: `https://rifqymuskar.github.io/adrian/`.

1. Gunakan repository **adrian** pada akun **rifqymuskar**.
2. Letakkan `index.html`, `.nojekyll`, dan folder `assets` di root repository.
3. Di **Settings → Pages**, pilih **Deploy from a branch**, branch yang berisi file tersebut, folder **/(root)**, lalu simpan.
4. Setelah deployment selesai, periksa URL di atas dan coba link tamu, kalender, peta, salin rekening, serta kontak WhatsApp pada ponsel.

Folder `mockups` adalah konsep awal dan tidak perlu diunggah. Jam pada mockup awal bukan data website final. Folder `.preview` berisi hasil pemeriksaan lokal dan tidak perlu dipublikasikan.

Contoh tautan undangan: `https://rifqymuskar.github.io/adrian/?to=Bapak%20Andi%20%26%20Keluarga`.

## File utama

- `index.html`: konten, tautan kontak/lokasi, rekening yang ditampilkan, metadata berbagi.
- `assets/style.css`: tampilan responsif, sampul, navigasi, dan dukungan pengurangan animasi.
- `assets/app.js`: personalisasi, buka undangan, countdown WITA, salin rekening.
- `assets/teddy.svg`, `favicon.svg`, `share.png`: ilustrasi lokal dan gambar pratinjau tautan.
- `assets/aqiqah-adrian-16-desember-2026-v2.png`: gambar berbagi aktif (1200 × 630); judul aqiqah, nama lengkap, dan tanggal diperbesar serta diletakkan di tengah.
- `assets/aqiqah-adrian.ics`: kalender 11.00–14.00 WITA (03.00–06.00 UTC).

Jika tanggal/jam berubah, sesuaikan HTML, konstanta START/END di JavaScript, kalender ICS, serta gambar berbagi. Jika rekening berubah, sesuaikan tampilan HTML dan konstanta ACCOUNT di JavaScript.

Peta memerlukan koneksi ke Google Maps. Tombol petunjuk arah dan tautan lokasi tetap tersedia bila iframe tidak dimuat. Tampilan inti memakai font sistem dan ilustrasi lokal. Tanpa JavaScript, konten, kalender, peta, nomor rekening, dan tautan kontak tetap bisa diakses. Pratinjau WhatsApp menggunakan gambar umum; nama tamu baru ditampilkan setelah link dibuka.

## Pemeriksaan

- `node --check assets/app.js`
- `node scripts/check-interactions.cjs` — logika countdown sebelum/saat/setelah acara, nama tamu sebagai teks, buka sampul, serta salin rekening berhasil/ditolak.
- `python scripts/check-content.py` — konten final, ID unik, tautan lokal, SVG, serta kalender 11.00–14.00 WITA.

Pengujian logika memakai DOM simulasi, bukan browser nyata. Pemeriksaan visual ponsel/desktop, pemuatan iframe Google Maps, impor kalender pada perangkat, dan pratinjau WhatsApp belum terverifikasi karena alat browser lokal tidak berhasil tersambung/merespons pada sesi implementasi. Website belum dipublikasikan.

## Pembaruan pratinjau tautan

Unggah ulang `index.html` dan `assets/aqiqah-adrian-16-desember-2026-v2.png`, atau gunakan isi paket ZIP terbaru. Metadata Open Graph dan Twitter Card kini memakai judul **Undangan Aqiqah Andi Adrian Alkahfi Muskar — 16 Desember 2026**. Tanggal, jam WITA, dan lokasi diletakkan di awal deskripsi. Gambar menggunakan URL baru untuk membedakannya dari gambar versi pertama.

Perubahan lokal belum mengubah website yang sudah diunggah. Setelah deployment, bagikan ulang tautan dan periksa hasilnya di aplikasi tujuan. Panjang teks yang ditampilkan, bentuk thumbnail, dan penyegaran cache ditentukan masing-masing aplikasi; metadata tidak dapat memaksa layout identik di semua aplikasi. Bila Facebook masih menampilkan versi lama, periksa URL melalui https://developers.facebook.com/tools/debug/ dan gunakan fasilitas penyegaran yang tersedia. Preview aplikasi pesan belum diuji langsung pada sesi perubahan metadata ini.
