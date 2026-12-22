# Kelvo · link di bio

Halaman link-in-bio Kelvo Socks, versi React (Vite). Diporting dari desain HTML "Mobile · link di bio".

## Menjalankan

```bash
npm install
npm run dev      # server lokal
npm run build    # hasil statis di folder dist/
```

## Mengisi konten

Semua teks, link, dan foto ada di `src/data.js`. Cari tanda `TODO`:

- `hero`: foto besar paling atas (`public/products/ankle-wide.webp`) dan produk yang dituju

- `links.instagram`: masih `null`; ikon Instagram di bar atas baru muncul setelah diisi
- `products[].image`: foto di `public/products/` (crop persegi 320px dari foto katalog). Kalau diisi `null`, yang tampil ilustrasi kaos kaki sesuai `cut`.
- `tiktokVideos[].thumbnail`: section "Terbaru di TikTok" baru muncul kalau minimal satu thumbnail diisi.

Link eksternal otomatis dibuka di tab baru (`target="_blank" rel="noopener"`). Gambar preview saat link dibagikan: `public/og.jpg`.

## Struktur

```
src/
  data.js            isi halaman
  App.jsx            susunan section
  components/        Header, Hero, Products, SockFigure, TikTokGrid, Faq, Dock (tombol belanja menempel di bawah), Icons
  styles.css         gaya + @font-face
  assets/fonts/      Rubik & Space Mono (subset latin, SIL OFL 1.1)
```
