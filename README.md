# Laman Web Sekolah

![Laman Web Sekolah](docs/banner.svg)

[![Deploy](https://github.com/ittihadiahtanjungpagar/web-sekolah/actions/workflows/deploy.yml/badge.svg)](https://github.com/ittihadiahtanjungpagar/web-sekolah/actions/workflows/deploy.yml)
![Build](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fittihadiahtanjungpagar.github.io%2Fweb-sekolah%2Fbuild.json&query=%24.build&label=build)
![Astro](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fittihadiahtanjungpagar%2Fweb-sekolah%2Fmain%2Fpackage.json&query=%24.dependencies.astro&label=Astro&color=ff5d01)
![CMS](https://img.shields.io/badge/CMS-Pages%20CMS-123c2d)
![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222)

Laman web rasmi sekolah yang dibina dengan [Astro](https://astro.build), diurus melalui [Pages CMS](https://pagescms.org) dan diterbitkan di GitHub Pages. Kandungan boleh dikemas kini melalui borang tanpa menulis kod.

## Laman langsung

**https://ittihadiahtanjungpagar.github.io/web-sekolah/**

## Kandungan

- [Ciri-ciri](#ciri-ciri)
- [Halaman](#halaman)
- [Panduan untuk cikgu](#panduan-untuk-cikgu)
- [Privasi dan keselamatan](#privasi-dan-keselamatan)
- [Panduan teknikal](#panduan-teknikal)
- [Penyelesaian masalah](#penyelesaian-masalah)
- [Senarai semak berkala](#senarai-semak-berkala)

## Ciri-ciri

- Mesra telefon
- Kawalan saiz teks dan kontras tinggi
- Berita dengan pilihan draf
- Muat naik gambar dan PDF
- Deploy automatik selepas setiap perubahan

## Teknologi

| Lapisan | Pilihan |
|---|---|
| Framework | Astro (laman statik) |
| CMS | Pages CMS |
| Hosting | GitHub Pages |
| Automasi | GitHub Actions |
| Gaya | CSS biasa |

## Halaman

| Menu | Halaman |
|---|---|
| Utama | Utama |
| Profil | Profil Sekolah, Carta Organisasi, Pencapaian |
| Akademik | Kurikulum, Takwim |
| Murid | Hal Ehwal Murid, Muat Turun |
| Berita | Senarai dan halaman setiap berita |
| Hubungi | Hubungi |
| Butang | Kemasukan |

## Panduan untuk cikgu

1. Buka [app.pagescms.org](https://app.pagescms.org).
2. Log masuk dengan akaun GitHub yang diberi akses.
3. Pilih repo laman sekolah.
4. Ubah kandungan, kemudian tekan **Save**.
5. Tunggu beberapa minit dan muat semula laman.

| Tugas | Bahagian di Pages CMS |
|---|---|
| Nama, moto, logo, alamat, telefon | Tetapan sekolah |
| Gambar utama, aliran, statistik, galeri | Halaman Utama |
| Tambah berita | Berita |
| Tambah acara | Takwim |
| Buka atau tutup permohonan | Kemasukan |
| Borang dan surat PDF | Muat Turun |
| Halaman lain | Nama halaman berkenaan |

**Tambah berita:** isi tajuk, tarikh dan ringkasan (wajib), kemudian gambar dan isi. Tandakan **Draf** jika belum mahu dipaparkan di laman.

**Kemasukan:** butang *Mohon Sekarang* hanya muncul apabila status **Dibuka** dan pautan portal diisi. Tarikh tutup tidak menukar status secara automatik.

**Gambar:** gunakan nama fail yang ringkas tanpa ruang, dan kecilkan saiz gambar sebelum dimuat naik (sasaran di bawah 500 KB).

## Privasi dan keselamatan

Anggap **semua fail dalam repo boleh dilihat oleh umum**, termasuk berita draf.

- Jangan muat naik nombor kad pengenalan, maklumat peribadi murid, rekod disiplin, kesihatan atau kaunseling.
- Siarkan gambar orang hanya dengan kebenaran.
- Jangan simpan kata laluan atau token dalam repo.
- Aktifkan pengesahan dua faktor (2FA) pada akaun GitHub.
- Memadam fail tidak membuangnya daripada sejarah Git. Jika maklumat sensitif termuat naik, maklumkan pentadbir dengan segera.

## Panduan teknikal

### Struktur

```text
.github/workflows/deploy.yml   deploy automatik
.pages.yml                     borang Pages CMS
astro.config.mjs               alamat GitHub Pages dikesan automatik
public/images/, public/files/  gambar dan PDF
src/content/berita/            fail berita (.md)
src/data/                      kandungan halaman (.json)
src/layouts/                   header, footer dan kad
src/pages/                     halaman
src/styles/global.css          warna dan reka bentuk
```

### Jalankan di komputer

Perlukan Node.js versi terkini yang disokong oleh Astro.

```bash
npm ci
npm run dev
npm run build
```

### Tukar warna

Ubah `--hijau` dan `--emas` di baris pertama `src/styles/global.css`.

### Tambah medan atau halaman

Kemas kini fail data dalam `src/data/`, borangnya dalam `.pages.yml`, dan paparannya dalam `src/pages/`. Untuk halaman baharu, tambah juga pautan menu dalam `src/layouts/Asas.astro`.

## Penyelesaian masalah

| Masalah | Semakan |
|---|---|
| Perubahan tidak muncul | Lihat tab **Actions**, kemudian muat semula halaman |
| Deploy gagal (tanda merah) | Buka log dan baca ralat pertama |
| Laman 404 | Settings → Pages → Source mesti **GitHub Actions** |
| Menu CMS kosong | Pastikan `.pages.yml` berada di root repo |
| Gambar tidak keluar | Pilih semula gambar melalui medan Gambar |

Untuk membatalkan perubahan yang tersilap, buka **History** di GitHub Desktop, klik kanan commit berkenaan, pilih **Revert changes in commit**, kemudian **Push**.

## Senarai semak berkala

- **Mingguan:** berita dan pengumuman.
- **Bulanan:** takwim dan pautan.
- **Tahunan:** kemasukan, carta organisasi, statistik dan akses akaun. Serahkan akses kepada pengganti sebelum bertukar sekolah.

## Hak milik

Kandungan, logo dan gambar adalah milik sekolah atau pemilik asalnya.
