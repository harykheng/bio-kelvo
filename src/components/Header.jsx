import { SockL } from './Icons';

export default function Header({ profile, stats }) {
  return (
    <header className="header">
      <div className="logo" role="img" aria-label="Logo Kelvo">
        <div className="logo__word">
          <span>ke</span>
          <SockL />
          <span>vo</span>
        </div>
      </div>
      <h1 className="header__name">{profile.name}</h1>
      <div className="mono header__tagline">{profile.tagline}</div>
      <p className="header__bio">
        {profile.bio}
        <br />
        <span className="marker">{profile.bioHighlight}</span>
      </p>
      <ul className="proof" aria-label="Statistik">
        {stats.map((s) => (
          <li key={s.label}>
            <strong className="mono">{s.value}</strong> {s.label}
          </li>
        ))}
      </ul>
    </header>
  );
}
