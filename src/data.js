// Semua isi halaman ada di sini. Ganti nilai bertanda TODO sebelum dipakai live.
// Link yang masih '#' tetap bisa diklik tapi tidak ke mana-mana.

export const profile = {
  name: 'Kelvo Socks',
  tagline: 'everyday socks',
  bio: 'Kaos kaki harian yang nyaman,',
  bioHighlight: 'harga masuk akal.',
};

// Tampil sebagai satu baris bukti sosial di bawah bio.
export const stats = [
  { value: '[ANGKA]', label: 'followers IG' }, // TODO
  { value: '[ANGKA]', label: 'di TikTok' }, // TODO
  { value: '[RATING]', label: 'rating Shopee' }, // TODO
];

// Warna titik swatch untuk tiap nama warna produk.
export const colorSwatches = {
  Hitam: '#16171B',
  Putih: '#FFFFFF',
  Abu: '#9A9C9F',
  Navy: '#1F2D52',
};

export const links = {
  shopee: '#', // TODO: link toko Shopee
  tiktokShop: '#', // TODO: link TikTok Shop
  instagram: '#', // TODO: https://instagram.com/...
  tiktok: '#', // TODO: https://tiktok.com/@...
  whatsapp: '#', // TODO: https://wa.me/62xxxxxxxxxx?text=...
  tiktokAll: '#', // TODO: halaman profil TikTok
};

export const products = [
  {
    name: 'Kelvo Daily Ankle',
    cut: 'ankle', // menentukan ilustrasi tinggi kaos kaki selama foto belum ada
    colors: ['Hitam', 'Putih', 'Abu', 'Navy'],
    image: null, // TODO: path foto, mis. '/products/ankle.jpg'
    href: '#', // TODO
  },
  {
    name: 'Kelvo Low',
    cut: 'low',
    colors: ['Hitam', 'Putih', 'Abu'],
    image: null,
    href: '#',
  },
  {
    name: 'Kelvo Daily Crew',
    cut: 'crew',
    colors: ['Hitam', 'Putih', 'Abu', 'Navy'],
    image: null,
    href: '#',
  },
  {
    name: 'Kelvo Cushion',
    cut: 'cushion',
    colors: ['Hitam', 'Putih'],
    image: null,
    href: '#',
  },
];

export const weeklyPack = {
  title: '7 pasang sewarna. Nggak ada lagi kaos kaki ganjil.',
  cta: 'Lihat Paket Seminggu',
  href: '#', // TODO
};

export const bundleNote = {
  title: 'Satu pasang nggak pernah cukup.',
  text: 'Ambil paket 3 pasang,',
  highlight: 'lebih hemat per pasang.',
  href: '#', // TODO: link paket 3 pasang di Shopee
};

// Section "Terbaru di TikTok" baru muncul kalau minimal satu video punya thumbnail.
// Kotak kosong tidak ditampilkan ke pengunjung.
export const tiktokVideos = [
  { label: 'Video 1', thumbnail: null, href: '#' }, // TODO
  { label: 'Video 2', thumbnail: null, href: '#' },
  { label: 'Video 3', thumbnail: null, href: '#' },
];

export const faqs = [
  {
    q: 'Ukurannya berapa?',
    a: 'All size dewasa, [EU ...], panjang telapak [... cm]. Tinggi diukur dari dasar tumit.', // TODO
    open: true,
  },
  {
    q: 'Cara rawatnya?',
    a: 'Cuci terbalik, air dingin, jemur di tempat teduh.',
  },
  {
    q: 'Dikirim dari mana?',
    a: '[KOTA PENGIRIMAN]', // TODO
  },
];

export const footerText = 'kelvo · everyday socks';
