"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product, Category } from "@/types/product";
import { money } from "@/lib/api";
import Icon from "./Icon";
export default function Catalog({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [category, setCategory] = useState(0),
    [query, setQuery] = useState(""),
    [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!category || p.CategoryId === category) &&
        p.nombre.toLowerCase().includes(query.toLowerCase()),
    );
    if (sort === "low") list.sort((a, b) => a.precio - b.precio);
    if (sort === "high") list.sort((a, b) => b.precio - a.precio);
    return list;
  }, [products, category, query, sort]);
  return (
    <section className="container catalog" id="productos">
      <div className="catalog-top">
        <div className="filter-tabs" aria-label="Filtrar por categoría">
          <button
            className={!category ? "active" : ""}
            onClick={() => setCategory(0)}
          >
            Todo el catálogo
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={category === c.id ? "active" : ""}
              onClick={() => setCategory(c.id)}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        <span className="result-count">{filtered.length} productos</span>
      </div>
      <div className="catalog-tools">
        <label className="search-box">
          <Icon name="search" />
          <input
            aria-label="Buscar producto"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="¿Qué estás buscando?"
          />
        </label>
        <select
          aria-label="Ordenar productos"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="featured">Selección Nexo</option>
          <option value="low">Menor precio</option>
          <option value="high">Mayor precio</option>
        </select>
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p, i) => (
            <article className="product-card" key={p.id}>
              <Link className="product-image" href={`/products/${p.id}`}>
                <span className="product-tag">
                  {i === 0
                    ? "SELECCIÓN NEXO"
                    : p.category?.nombre || "TECNOLOGÍA"}
                </span>
                {/* Fotos oficiales de producto, consultadas desde el campo ImageUrl. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.ImageUrl || "/icon.svg"} alt={p.nombre} />
              </Link>
              <div className="card-body">
                <span className="product-category">
                  {p.category?.nombre || "TECNOLOGÍA"}
                </span>
                <Link href={`/products/${p.id}`}>
                  <h3>{p.nombre}</h3>
                </Link>
                <p>{p.descripcion}</p>
                <div className="card-bottom">
                  <strong>{money(p.precio)}</strong>
                  <Link href={`/products/${p.id}`}>
                    Ver producto <Icon name="box" size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">No encontramos productos con esa búsqueda.</div>
      )}
    </section>
  );
}
