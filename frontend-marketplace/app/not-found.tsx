import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container page-space empty">
      <span className="eyebrow blue">404</span>
      <h1>Producto o página no encontrado</h1>
      <p>El contenido que buscas no está disponible.</p>
      <Link className="button" href="/">
        Volver al catálogo
      </Link>
    </section>
  );
}
