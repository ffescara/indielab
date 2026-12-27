export default function Logo({ home = false }: { home?: boolean }) {
  return (
    <a href={home ? '#top' : '/'} className="brand" aria-label="Indielab home">
      <img className="brand-logo" src="/logo-32.webp" alt="" aria-hidden="true" />
      <span>Indielab</span>
    </a>
  );
}
