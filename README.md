# Dashboard Perkembangan Ekonomi Kabupaten Boyolali 2021–2025

Dashboard interaktif berbasis web yang dikembangkan dengan bahasa pemrograman **JavaScript**
(pustaka grafik Chart.js). HTML dan CSS dipakai untuk kerangka dan penataan tampilan.

## Struktur berkas

| Berkas | Fungsi |
|---|---|
| `index.html` | Kerangka halaman (sidebar, judul, area konten) dan pemanggil skrip |
| `css/style.css` | Tampilan: warna, tata letak, mode terang/gelap, versi layar kecil |
| `js/data.js` | Data PDRB (hasil olah `DATA_MASTER`, sumber BPS Kabupaten Boyolali) |
| `js/app.js` | Logika JavaScript: filter tahun/dasar harga, perhitungan, tabel, dan grafik Chart.js |
| `assets/logo-bps.png` | Logo BPS |

## Cara menjalankan

1. Pastikan komputer terhubung ke internet (Chart.js dan huruf dimuat dari CDN).
2. Buka `index.html` di peramban (Chrome, Edge, atau Firefox). Tidak perlu instalasi.

## Catatan

- Pengolahan dan pembersihan data dilakukan terpisah dengan Python (pandas); grafik statis
  untuk laporan dibuat dengan matplotlib. Dashboard ini hanya membaca hasil olahnya (`js/data.js`).
- Angka 2024 bersifat sementara dan 2025 sangat sementara sesuai keterangan BPS.
