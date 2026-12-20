// Menampilkan gambar kalau ada; kalau belum, kotak placeholder berlabel.
export default function Placeholder({ src, label, className = '' }) {
  return (
    <div className={`slot ${className}`}>
      {src ? <img src={src} alt={label} loading="lazy" /> : label}
    </div>
  );
}
