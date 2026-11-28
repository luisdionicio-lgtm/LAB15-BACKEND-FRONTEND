import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser, serverApi } from "@/lib/auth";
import { money } from "@/lib/api";
import type { Product } from "@/types/product";
import Icon from "@/components/Icon";
export const dynamic = "force-dynamic";
export default async function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  let product: Product | null = null;
  let missing = false;
  try {
    product = await serverApi<Product>(`/products/${id}`);
  } catch (e) {
    missing = e instanceof Error && e.message === "NOT_FOUND";
  }
  if (missing) notFound();
  if (!product)
    return (
      <section className="container page-space">
        <div className="notice error">
          No pudimos consultar el producto. Intenta nuevamente.
        </div>
        <Link href="/" className="button">
          Volver al catálogo
        </Link>
      </section>
    );
  return (
    <section className="container page-space">
      <div className="breadcrumb">
        <Link href="/">Inicio</Link>
        <span>/</span>
        <Link href="/#productos">{product.category?.nombre || "Catálogo"}</Link>
        <span>/</span>
        <span>{product.nombre}</span>
      </div>
      <div className="detail-grid">
        <div className="detail-photo">
          <span className="product-tag">SELECCIÓN NEXO</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.ImageUrl || "/icon.svg"} alt={product.nombre} />
        </div>
        <div className="detail-content">
          <span className="eyebrow dark">
            {product.category?.nombre || "TECNOLOGÍA"}
          </span>
          <h1>{product.nombre}</h1>
          <span className="detail-reference">
            REF. NX-{String(product.id).padStart(4, "0")}
          </span>
          <p className="detail-price">{money(product.precio)}</p>
          <div className="description">
            <h2>Hecho para tu día.</h2>
            <p>{product.descripcion || "Descubre tu siguiente conexión."}</p>
          </div>
          <div className="detail-note">
            <Icon name="shield" />
            Explora con tu cuenta protegida.
          </div>
          <Link className="button" href="/#productos">
            Seguir explorando
          </Link>
          <div className="detail-specs">
            <div>
              <span>Categoría</span>
              <strong>{product.category?.nombre || "General"}</strong>
            </div>
            <div>
              <span>ID del producto</span>
              <strong>{product.id}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
