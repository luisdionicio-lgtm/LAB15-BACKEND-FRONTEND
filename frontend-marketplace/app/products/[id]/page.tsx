import Link from "next/link";
import ProductIllustration from "@/components/ProductIllustration";
import { notFound } from "next/navigation";
import { API_URL, money } from "@/lib/api";
import type { Product, ApiResponse } from "@/types/product";
export const dynamic = "force-dynamic";
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  let product: Product | null = null;
  let missing = false;
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      cache: "no-store",
    });
    if (response.status === 404) missing = true;
    else {
      const result: ApiResponse<Product> = await response.json();
      if (response.ok && result.success) product = result.data;
    }
  } catch {
    /* Mostrar un mensaje de conexión sin confundirlo con un 404. */
  }
  if (missing) notFound();
  if (!product)
    return (
      <section className="container page-space">
        <div className="notice error" role="alert">
          No se pudo conectar con el catálogo. Intenta nuevamente.
        </div>
        <Link className="button secondary" href="/">
          Volver al catálogo
        </Link>
      </section>
    );
  return (
    <section className="container page-space">
      <div className="breadcrumb">
        <Link href="/">Inicio</Link> / <Link href="/#productos">Productos</Link>{" "}
        / {product.nombre}
      </div>
      <div className="detail-grid">
        <div className="detail-mark">
          <ProductIllustration name={product.nombre} />
        </div>
        <div className="detail-content">
          <span className="eyebrow blue">CONOCE CADA DETALLE</span>
          <h1>{product.nombre}</h1>
          <span className="badge">ID del producto: {product.id}</span>
          <p className="detail-price">{money(product.precio)}</p>
          <h2>Descripción</h2>
          <p className="description">
            {product.descripcion || "Sin descripción disponible."}
          </p>
          <hr />
          <Link className="button" href="/#productos">
            Volver al catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
