import Link from "next/link";
export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" href="/">
          <span className="brand-icon">m.</span>
          <span>
            Mini <strong>Marketplace</strong>
          </span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link href="/#productos">Productos</Link>
          <Link className="nav-admin" href="/admin">
            Administración
          </Link>
        </nav>
      </div>
    </header>
  );
}
