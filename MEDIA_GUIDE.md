# Panduan Media & Aset Website Saurdot (`MEDIA_GUIDE.md`)

Semua aset media ditempatkan di dalam folder `public/media/` pada workspace `Saurdot Web` dan otomatis dapat diakses sebagai URL `/media/...` oleh website.

## Struktur Folder Media Saat Ini

```text
public/
└── media/
    ├── logo/
    │   ├── LogoFor3D.png            # Logo asli 2D Saurdot (sumber ekstrusi 3D Hero)
    │   ├── LogoFor3D-vector.svg     # Hasil trace vektor presisi 2-layer untuk ekstrusi 3D Three.js
    │   ├── LogoKiriAtas.png         # Logo asli untuk pojok kiri atas (Navbar & Footer)
    │   └── LogoKiriAtas-clean.png   # Versi background transparan untuk Navbar & Footer
    ├── Gorga/
    │   ├── Aksara Batak/            # Huruf Aksara Batak (SVG & PNG) yang terbang 3D di Hero
    │   ├── Ornamen Pembatas/        # Ornamen Gorga & Ulos garis pembatas halaman
    │   ├── Ornamen Tambahan & Desain/ # Ornamen Gorga dekoratif di seluruh halaman
    │   └── processed/               # Vektor Gorga transparan & pembatas siap pakai
    ├── activities/
    │   ├── saitnihuta/              # Foto kegiatan UPT SD Negeri 021 Saitnihuta
    │   └── HKBP Sirisirisi/         # Foto kunjungan Sekolah Minggu HKBP Sirisirisi
    └── members/
        ├── Saurdot 1.0/             # 8 folder anggota generasi pertama (lengkap dengan foto)
        └── Saurdot 2.0/             # 9 folder anggota generasi kedua (siap diisi foto kapan saja)
```

## Menambahkan Foto Anggota Saurdot 2.0 (Otomatis Terdeteksi!)

Anda **tidak perlu mengubah kode** saat foto anggota **Saurdot 2.0** sudah siap:
1. Masukkan file foto (`.jpg`, `.jpeg`, `.png`, atau `.webp`) langsung ke folder masing-masing anggota di `public/media/members/Saurdot 2.0/<Nama Lengkap>/` (misal `Rafael Y. Panjaitan/`, `Alvaro B. C. Munthe/`, `Aurel I. Manik/`, `Bram A. Nababan/`, `Johan R. Silalahi/`, `Krisjhon M. Purba/`, `Meta S. Sinaga/`, `Naomi A. Sihombing/`, `Tabitha K. F. Simangunsong/`).
2. Jika satu folder berisi lebih dari 1 foto, kartu anggota otomatis menampilkan tombol titik penggeser foto (photo switcher).
3. Jalankan ulang `npm run build` (atau push ke Git/Netlify) dan foto akan langsung tampil menggantikan placeholder.

## Menambah Kegiatan Baru

1. Buat folder baru di `public/media/activities/<nama-folder>/` dan masukkan foto-foto dokumentasi.
2. Tambahkan entri kegiatan baru pada array `ACTIVITIES` di `src/data/activities.ts`.

## Mengaktifkan Email Otomatis untuk Form Kontak di Netlify

Website ini sudah terkonfigurasi untuk **Netlify Forms** (`name="contact"`). Setelah deploy ke Netlify:
1. Buka dashboard Netlify site Anda (`saurdot.site`).
2. Masuk ke **Project configuration -> Notifications -> Emails and webhooks -> Form notifications**.
3. Klik **Add notification -> Email notification**, pilih form `contact`, dan masukkan email tujuan **`saurdotsocialproject@gmail.com`**.
