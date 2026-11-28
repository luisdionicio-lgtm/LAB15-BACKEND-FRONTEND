import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="container footer-main">
        <div className="brand footer-brand">
          <span className="brand-symbol">N</span>
          <span>
            NEXO<span className="brand-dot">.</span>
            <small>TECH MARKETPLACE</small>
          </span>
        </div>
        <p>
          Tu próxima gran idea
          <br />
          empieza con la tecnología correcta.
        </p>
        <div>
          <Link href="/#productos">Explorar catálogo</Link>
          <Link href="/login">Mi cuenta</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Nexo · Mini Marketplace. Todos los
          derechos reservados.
        </span>
        <span>Diseñado para conectar contigo.</span>
      </div>
    </footer>
  );
}
