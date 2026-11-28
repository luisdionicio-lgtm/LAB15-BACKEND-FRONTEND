import Link from "next/link";
import ProductIllustration from "@/components/ProductIllustration";
import { api, money } from "@/lib/api";
import type { Product } from "@/types/product";
export const dynamic = "force-dynamic";
export default async function Home() {
  let products: Product[] = [];
  let error = "";
  try {
    products = await api<Product[]>("/products");
  } catch {
    error =
      "No pudimos cargar los productos. Verifica que el backend esté disponible e inténtalo nuevamente.";
  }
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">TU PRÓXIMO FAVORITO ESTÁ AQUÍ</span>
            <h1>
              Pequeños descubrimientos.
              <br />
              <em>Grandes posibilidades.</em>
            </h1>
            <p>
              Tecnología que hace más fácil tu día. Explora nuestro catálogo y
              encuentra lo que va contigo.
            </p>
            <a className="button light" href="#productos">
              Explorar productos
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit" />
            <div className="art-laptop">
              <div className="art-screen">
                <span>m.</span>
                <small>ENCUENTRA TU PRÓXIMO FAVORITO</small>
              </div>
              <div className="art-base" />
            </div>
            <div className="art-tag">Una selección para ti</div>
          </div>
        </div>
      </section>
      <section className="container catalog" id="productos">
        <div className="section-heading">
          <div>
            <span className="eyebrow blue">EXPLORA EL CATÁLOGO</span>
            <h2>Descubre nuestros productos</h2>
            <p>Lo que necesitas, en un solo lugar.</p>
          </div>
          <span className="count">{products.length} productos</span>
        </div>
        {error ? (
          <div className="notice error" role="alert">
            {error}
            <p>
              <Link href="/">Volver a intentar</Link>
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="empty">
            Aún no hay productos. Pronto encontrarás novedades aquí.
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-mark">
                  <ProductIllustration name={product.nombre} />
                </div>
                <div className="card-body">
                  <span className="product-ref">
                    PRODUCTO #{String(product.id).padStart(3, "0")}
                  </span>
                  <h3>{product.nombre}</h3>
                  <p>{product.descripcion || "Sin descripción disponible."}</p>
                  <div className="card-bottom">
                    <strong>{money(product.precio)}</strong>
                    <Link href={`/products/${product.id}`}>Ver detalles</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="container bottom-note">
        <div>
          <h3>Un catálogo que crece contigo</h3>
          <p>
            Consulta todos los detalles antes de elegir tu próximo producto.
          </p>
        </div>
        <Link className="button secondary" href="/admin">
          Gestionar catálogo
        </Link>
      </section>
    </>
  );
}
