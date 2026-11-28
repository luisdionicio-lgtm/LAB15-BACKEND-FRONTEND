export default function Footer() {
  return (
    <footer>
      <div className="container footer-row">
        <span>
          <strong>Mini Marketplace</strong> · Tecnología para tu día a día
        </span>
        <span>
          © {new Date().getFullYear()} Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
