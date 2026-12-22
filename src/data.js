// Semua isi halaman ada di sini. Ganti nilai bertanda TODO sebelum dipakai live.

export const profile = {
  name: 'Kelvo Socks',
  headline: 'Nggak ada lagi kaos kaki',
  headlineAccent: 'ganjil.',
  bio: 'Kaos kaki harian yang nyaman, harga masuk akal.',
};

// Foto besar paling atas; mengarah ke produk pertama di daftar `products`.
export const hero = {
  image: '/products/ankle-wide.webp',
  productIndex: 0,
};

// Warna titik swatch untuk tiap nama warna produk.
export const colorSwatches = {
  Hitam: '#16171B',
  Putih: '#FFFFFF',
  Abu: '#9A9C9F',
  Navy: '#1F2D52',
};

export const links = {
  shopee: 'https://shopee.co.id/kelvosocks',
  tiktokShop: 'https://vt.tiktok.com/ZS9aGk2YwVFBj-jcpyM/',
  instagram: null, // TODO: isi link IG; selama null, tombol Instagram disembunyikan
  tiktok: 'https://www.tiktok.com/@kelvo.socks',
  whatsapp: 'https://wa.me/6287780722878?text=Halo%20Kelvo%2C%20mau%20tanya%20stok',
  tiktokAll: 'https://www.tiktok.com/@kelvo.socks',
};

export const products = [
  {
    name: 'Kelvo Daily Ankle',
    cut: 'ankle', // menentukan ilustrasi tinggi kaos kaki selama foto belum ada
    colors: ['Hitam', 'Putih', 'Abu', 'Navy'],
    image: '/products/ankle.webp',
    href: 'https://s.shopee.co.id/5VXsBhEwYG',
  },
  {
    name: 'Kelvo Low',
    cut: 'low',
    colors: ['Hitam', 'Putih', 'Abu'],
    image: '/products/low.webp',
    href: 'https://s.shopee.co.id/7VIwZOUA4y',
  },
  {
    name: 'Kelvo Daily Crew',
    cut: 'crew',
    colors: ['Hitam', 'Putih', 'Abu', 'Navy'],
    image: '/products/crew.webp',
    href: 'https://s.shopee.co.id/qm2d9XCua',
  },
  {
    name: 'Kelvo Cushion',
    cut: 'cushion',
    colors: ['Hitam', 'Putih'],
    image: '/products/cushion.webp',
    href: 'https://s.shopee.co.id/4LLunb9mn3',
  },
];

export const weeklyPack = {
  title: '7 pasang sewarna.',
  cta: 'Lihat Paket Seminggu',
  href: 'https://s.shopee.co.id/5VXsBhEwYG',
};

export const bundleNote = {
  title: 'Satu pasang nggak pernah cukup.',
  text: 'Ambil paket 3 pasang,',
  highlight: 'lebih hemat per pasang.',
  href: 'https://s.shopee.co.id/5VXsBhEwYG',
};

// Section "Terbaru di TikTok" baru muncul kalau minimal satu video punya thumbnail.
// Kotak kosong tidak ditampilkan ke pengunjung.
export const tiktokVideos = [
  { label: 'Video 1', thumbnail: null, href: 'https://www.tiktok.com/@kelvo.socks' }, // TODO: thumbnail & link video
  { label: 'Video 2', thumbnail: null, href: 'https://www.tiktok.com/@kelvo.socks' },
  { label: 'Video 3', thumbnail: null, href: 'https://www.tiktok.com/@kelvo.socks' },
];

export const faqs = [
  // "Ukurannya berapa?" dihapus sampai ukuran asli dipastikan.
  {
    q: 'Cara rawatnya?',
    a: 'Cuci dibalik, pakai air biasa, jangan pakai pemutih. Jemur di tempat teduh, nggak perlu disetrika.',
    open: true,
  },
  {
    q: 'Dikirim dari mana?',
    a: 'Dikirim dari Bekasi, diproses di hari yang sama kalau order sebelum 12:00 WIB.',
  },
];

export const footerText = 'kelvo · everyday socks';
