import Link from "next/link";
import { requireUser, serverApi } from "@/lib/auth";
import type { Product, Category } from "@/types/product";
import Catalog from "@/components/Catalog";
import Icon from "@/components/Icon";
export const dynamic = "force-dynamic";
export default async function Home() {
  await requireUser();
  let products: Product[] = [],
    categories: Category[] = [];
  let error = false;
  try {
    [products, categories] = await Promise.all([
      serverApi<Product[]>("/products"),
      serverApi<Category[]>("/categories"),
    ]);
  } catch {
    error = true;
  }
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <span className="eyebrow">SELECCIÓN NEXO / 2026</span>
          <h1>
            Potencia lo
            <br />
            que te <em>mueve.</em>
          </h1>
          <p>
            Tu espacio. Tu ritmo. Tu siguiente nivel.
            <br />
            Descubre tecnología hecha para seguirte.
          </p>
          <a href="#productos" className="button lime">
            Encuentra tu próximo favorito
          </a>
          <div className="hero-detail">
            <span className="hero-line" />
            BUEN DISEÑO. GRANDES POSIBILIDADES.
          </div>
        </div>
        <span className="hero-index">01 / THE NEXT CONNECTION</span>
      </section>
      <section className="brand-strip">
        <div className="container">
          <span>LAS MARCAS QUE TE MUEVEN</span>
          <strong>Lenovo</strong>
          <strong className="logitech">logitech</strong>
          <strong>SAMSUNG</strong>
          <strong>SONY</strong>
          <strong>Keychron</strong>
        </div>
      </section>
      <section className="container intro">
        <div>
          <span className="eyebrow dark">MENOS RUIDO. MÁS CONEXIÓN.</span>
          <h2>
            Tu próximo setup
            <br />
            empieza aquí<span>.</span>
          </h2>
        </div>
        <p>
          Herramientas que se sienten bien,
          <br />
          se ven mejor y van a tu ritmo.
          <br />
          Una selección para hacer más de lo que te gusta.
        </p>
      </section>
      {error ? (
        <div className="container notice error" role="alert">
          El catálogo está iniciando. Recarga la página en unos segundos.
        </div>
      ) : (
        <Catalog products={products} categories={categories} />
      )}
      <section className="container editorial">
        <div>
          <span className="eyebrow">TU ESPACIO, REIMAGINADO</span>
          <h2>
            Haz lugar
            <br />
            para lo que sigue.
          </h2>
          <p>
            Desde tu primera idea hasta tu mejor proyecto.
            <br />
            Equipa tu día con una nueva perspectiva.
          </p>
          <Link className="button light" href="/#productos">
            Arma tu próximo setup
          </Link>
        </div>
        <div className="editorial-art">
          <span>N.</span>
          <small>CREATE YOUR NEXT.</small>
        </div>
      </section>
      <section className="container values">
        <div>
          <Icon name="spark" size={28} />
          <h3>Elegidos con intención</h3>
          <p>Tecnología que suma a tu día.</p>
        </div>
        <div>
          <Icon name="shield" size={28} />
          <h3>Una conexión segura</h3>
          <p>Tu cuenta y tu sesión, protegidas.</p>
        </div>
        <div>
          <Icon name="box" size={28} />
          <h3>Todos los detalles</h3>
          <p>Compara, explora y encuentra tu favorito.</p>
        </div>
      </section>
    </>
  );
}
