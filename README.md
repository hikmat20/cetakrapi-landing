# CetakRapi — Landing Page Jasa Percetakan Digital

Template landing page satu brand untuk jasa percetakan digital. Statis (HTML + CSS + JavaScript),
tanpa framework dan tanpa proses build, jadi bisa langsung dibuka di browser atau dipakai sebagai
acuan saat dikonversi ke Laravel + Blade.

> Semua data di sini adalah contoh: nama brand, nomor WhatsApp, alamat, harga, dan testimoni perlu
> diganti dengan data asli sebelum dipakai untuk klien.

## Halaman

| File | Isi |
| --- | --- |
| `index.html` | Landing page utama: slider promo, hero, layanan, paket harga, portofolio, proses, testimoni, FAQ, CTA |
| `produk.html` | Katalog 15 produk dengan pencarian nama, filter kategori, filter alfabet A–Z, dan sortir harga |
| `detail-produk.html` | Detail produk: galeri video + beberapa foto dengan popup media, deskripsi, tabel spesifikasi, keunggulan, produk terkait |
| `kategori.html` | Enam kategori produk dengan jumlah item |
| `layanan.html` | Enam layanan versi panjang (cocok untuk, bahan & finishing, harga mulai) |
| `kontak.html` | WhatsApp, telepon, email, alamat, jam buka, peta, dan form yang menyusun pesan WhatsApp |

## Fitur

- **Slider promo** — tiga banner contoh di beranda (di atas hero) dan di halaman produk: teks di kiri,
  gambar di kanan, tinggi 360 px, dengan panah, titik navigasi, autoplay (berhenti saat kursor di
  atasnya), dan swipe di layar sentuh. Gayanya ada di `promo.css` agar dipakai kedua halaman.
- **Mode gelap** — tombol di navigasi, pilihan disimpan di `localStorage`.
- **10 palet warna** — Oranye & krem (default), Biru tua & emas, Hijau pinus, Plum & rose,
  Teal & mint, Grafit & baja, Marun & gading, Indigo & lavender, Zaitun & sage, Samudra & biru es.
  Tombol pemilih palet ada di navigasi; tiap palet punya versi terang dan gelap, berlaku di semua
  halaman, dan diingat browser.
- **10 pilihan font** — pasangan font populer dari Google Fonts: Jakarta + Instrument (default),
  Poppins + Playfair, Inter + Lora, Montserrat + Merriweather, DM Sans + DM Serif,
  Manrope + Fraunces, Outfit + Bitter, Space Grotesk, Rubik + Roboto Slab, Sora + Libre Baskerville.
  Tombol "Aa" di navigasi membuka daftarnya; pilihan disimpan di `localStorage`.
- **Katalog interaktif** — pencarian, filter kategori (bisa lebih dari satu), filter huruf awal,
  sortir harga. Semua filter aktif disimpan di URL sehingga tautannya bisa dibagikan, misalnya
  `produk.html?kategori=banner,stiker&q=banner&sort=harga-naik`.
- **Keranjang sederhana** — tambah beberapa produk dari katalog atau halaman detail, atur jumlah,
  lalu kirim seluruh daftar pesanan sekaligus lewat WhatsApp. Disimpan di `localStorage`.
- **Galeri media di detail produk** — setiap produk bisa punya satu video dan beberapa foto. Video
  selalu ditampilkan lebih dulu dan diputar otomatis tanpa suara (mute, loop), lalu foto. Klik media
  mana pun untuk membuka popup ukuran besar; di dalam popup ada tombol sebelumnya/berikutnya,
  panah kiri-kanan, Esc untuk menutup, dan klik latar gelap untuk keluar.
- **Responsif** — diuji pada breakpoint 1000, 820, dan 620 px; menghormati `prefers-reduced-motion`.

## Struktur file

```
index.html                Halaman utama
produk.html               Katalog produk
detail-produk.html        Detail produk (konten diisi dari ?id=)
kategori.html             Kategori produk
layanan.html              Layanan
kontak.html               Kontak
styles.css                Gaya dasar + komponen bersama (nav, kartu, footer)
pages.css                 Gaya khusus halaman produk/kategori/layanan/kontak/detail
promo.css                 Gaya slider banner promo (dipakai beranda & halaman produk)
theme.css                 Mode gelap
palette.css               Sistem 10 palet warna (token + penyesuaian komponen) dan gaya menunya
fonts.css                 Sistem 10 pilihan font (--sans/--serif per pilihan)
script.js                 Menu mobile, nav sticky, tahun footer, mode gelap, pemilih palet & font, form WA
produk-data.js            Data 15 produk + 6 kategori (dipakai katalog & detail)
produk.js                 Logika katalog (cari/filter/sortir) dan halaman detail (galeri media, popup, spesifikasi)
keranjang.js              Keranjang pesanan + kirim daftar via WhatsApp
slider.js                 Slider banner promo di beranda dan halaman produk
assets/                   Foto contoh (AI-generated) untuk hero, kategori, dan tiap produk
assets/video-*.mp4         Tiga video contoh produk (6 detik, 720×720, tanpa audio)
```

## Menjalankan lokal

Cukup buka `index.html`, atau jalankan server statis agar URL `?id=` dan `?q=` bekerja rapi:

```bash
cd files
python3 -m http.server 3000
# buka http://localhost:3000
```

## Kustomisasi cepat

- **Warna**: token di `:root` pada `styles.css` (`--ink`, `--paper`, `--accent`, `--cream`); sembilan
  palet tambahan di `palette.css`. Untuk menambah palet baru, salin satu blok token
  `[data-palette="nama"]` beserta pasangan `[data-theme="dark"][data-palette="nama"]`, lalu tambahkan
  satu tombol `data-palette-option="nama"` di setiap file HTML (menu palet di navigasi).
- **Produk**: tambah/ubah objek di `PRODUK` pada `produk-data.js` (`id`, `nama`, `kategori`,
  `harga`, `satuan`, `spesifikasi`, `deskripsi`, `gambar`). Dua properti opsional untuk galeri media:
  `video` (satu file MP4, tampil paling depan) dan `galeri` (array path foto tambahan). Foto pertama
  selalu memakai `gambar`; foto kategori ikut ditambahkan otomatis bila berbeda.
- **Kontak**: ganti nomor `6281234567890` (format WhatsApp internasional), email, dan alamat di
  semua file HTML.
- **Font**: `fonts.css` berisi sepuluh pasangan font (`--sans` untuk teks, `--serif` untuk kata
  miring di judul). Semua keluarga dimuat dari satu tautan Google Fonts di `<head>` setiap halaman,
  jadi butuh koneksi internet. Untuk menambah pilihan, tambahkan blok `[data-font="nama"]`, tautan
  keluarganya di Google Fonts, dan satu tombol `data-font-option="nama"` di menu "Aa".

## Catatan aset

Foto di `assets/` adalah gambar contoh hasil AI, bukan hasil cetak asli. Sebelum dipakai untuk klien,
ganti dengan foto portofolio sendiri agar tidak menyesatkan.

## Rencana konversi ke Laravel

Struktur halaman ini dipetakan langsung ke Blade:

- `resources/views/layouts/app.blade.php` — head, nav, footer dari `index.html`
- `resources/views/components/` — `nav`, `footer`, `product-card`, `badge`, `price`
- `resources/views/pages/` — `home`, `produk/index`, `produk/show`, `kategori`, `layanan`, `kontak`
- `produk-data.js` menjadi seeder `ProductSeeder` + `CategorySeeder`
- Pencarian/filter/sortir dipindah ke query string dan diolah di controller (atau komponen Livewire)
- Mode gelap, palet warna, dan pilihan font tetap di sisi klien (`localStorage` + atribut pada `<html>`)
