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

- `links`: URL Shopee, TikTok Shop, Instagram, TikTok, WhatsApp (format `https://wa.me/62...`)
- `stats`: angka followers dan rating
- `products[].image`: taruh foto di `public/` lalu isi path, mis. `/products/ankle.jpg`. Selama kosong, yang tampil ilustrasi kaos kaki sesuai `cut` (ankle/low/crew/cushion).
- `tiktokVideos[].thumbnail`: section "Terbaru di TikTok" baru muncul kalau minimal satu thumbnail diisi.
- `faqs`: ukuran dan kota pengiriman

Link yang masih `#` tidak ke mana-mana; link eksternal otomatis dibuka di tab baru.

## Struktur

```
src/
  data.js            isi halaman
  App.jsx            susunan section
  components/        Header, MainLinks, Products, SockFigure, TikTokGrid, Faq, Icons
  styles.css         gaya + @font-face
  assets/fonts/      Rubik & Space Mono (subset latin, SIL OFL 1.1)
```
