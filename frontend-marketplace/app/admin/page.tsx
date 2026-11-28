"use client";
import { useEffect, useState } from "react";
import { api, money } from "@/lib/api";
import type { Product, Category } from "@/types/product";
const emptyForm = {
  nombre: "",
  precio: "",
  descripcion: "",
  CategoryId: "",
  ImageUrl: "",
};
export default function AdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<Product | null>(null);
  async function load() {
    setLoading(true);
    try {
      setProducts(await api<Product[]>("/products"));
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    Promise.all([api<Product[]>("/products"), api<Category[]>("/categories")])
      .then((data) => {
        if (active) {
          setProducts(data[0]);
          setCategories(data[1]);
        }
      })
      .catch(() => {
        if (active)
          setError("No se pudo cargar el catálogo. Verifica el backend.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  function reset() {
    setForm(emptyForm);
    setEditing(null);
  }
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (
      !form.nombre.trim() ||
      form.nombre.trim().length > 100 ||
      !/^\d+(\.\d{1,2})?$/.test(form.precio) ||
      Number(form.precio) > 99999999.99
    ) {
      setError("Revisa el nombre y el precio (máximo dos decimales).");
      return;
    }
    setBusy(true);
    try {
      await api<Product>(editing ? `/products/${editing}` : "/products", {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify({
          ...form,
          nombre: form.nombre.trim(),
          precio: Number(form.precio),
          CategoryId: Number(form.CategoryId),
        }),
      });
      setMessage(
        editing
          ? "Producto actualizado correctamente."
          : "Producto registrado correctamente.",
      );
      reset();
      await load();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "No se pudo guardar el producto.",
      );
    } finally {
      setBusy(false);
    }
  }
  function edit(product: Product) {
    setEditing(product.id);
    setForm({
      nombre: product.nombre,
      precio: String(product.precio),
      descripcion: product.descripcion || "",
      CategoryId: String(product.CategoryId || ""),
      ImageUrl: product.ImageUrl || "",
    });
    setMessage("");
    setError("");
    document
      .getElementById("product-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  async function remove() {
    if (!deleting) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await api<null>(`/products/${deleting.id}`, { method: "DELETE" });
      if (editing === deleting.id) reset();
      setDeleting(null);
      setMessage("Producto eliminado correctamente.");
      await load();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "No se pudo eliminar el producto.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="container admin page-space">
      <div className="section-heading">
        <div>
          <span className="eyebrow blue">NEXO / CONTROL DEL CATÁLOGO</span>
          <h1>Administración de productos</h1>
          <p>Registra, edita y organiza los productos de tu marketplace.</p>
        </div>
        <span className="count">{products.length} productos</span>
      </div>
      {message && (
        <div className="notice success" role="status">
          {message}
        </div>
      )}
      {error && (
        <div className="notice error" role="alert">
          {error}
        </div>
      )}
      <div className="admin-grid">
        <section className="panel" id="product-form">
          <div className="panel-heading">
            <span className="panel-icon">{editing ? "✎" : "+"}</span>
            <div>
              <h2>
                {editing ? `Editar producto #${editing}` : "Nuevo producto"}
              </h2>
              <p>Completa la información del producto.</p>
            </div>
          </div>
          <form onSubmit={save}>
            <label htmlFor="nombre">
              Nombre del producto <span>*</span>
            </label>
            <input
              id="nombre"
              required
              maxLength={100}
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej. Teclado mecánico"
              disabled={busy}
            />
            <label htmlFor="precio">
              Precio en soles <span>*</span>
            </label>
            <input
              id="precio"
              type="number"
              min="0"
              max="99999999.99"
              step="0.01"
              required
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
              placeholder="0.00"
              disabled={busy}
            />
            <label htmlFor="descripcion">
              Descripción <small>Opcional</small>
            </label>
            <textarea
              id="descripcion"
              rows={4}
              maxLength={16000}
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              placeholder="Características y detalles del producto"
              disabled={busy}
            />
            <label htmlFor="category">
              Categoría <span>*</span>
            </label>
            <select
              id="category"
              required
              value={form.CategoryId}
              onChange={(e) => setForm({ ...form, CategoryId: e.target.value })}
              disabled={busy}
            >
              <option value="">Selecciona una categoría</option>
              {categories.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
            <label htmlFor="image-url">Imagen del producto</label>
            <input
              id="image-url"
              value={form.ImageUrl}
              onChange={(e) => setForm({ ...form, ImageUrl: e.target.value })}
              placeholder="https://… o /products/archivo.jpg"
              disabled={busy}
            />
            <button className="button full" disabled={busy}>
              {busy
                ? "Guardando…"
                : editing
                  ? "Guardar cambios"
                  : "Registrar producto"}
            </button>
            {editing && (
              <button
                className="button secondary full"
                type="button"
                onClick={reset}
                disabled={busy}
              >
                Cancelar edición
              </button>
            )}
            <p className="form-hint">
              Los campos marcados con * son obligatorios.
            </p>
          </form>
        </section>
        <section className="panel inventory">
          <div className="inventory-heading">
            <div>
              <h2>Catálogo de productos</h2>
              <p>Administra la información de cada registro.</p>
            </div>
            <button
              className="text-button"
              disabled={loading || busy}
              onClick={() => {
                setError("");
                load().catch(() =>
                  setError("No se pudo actualizar el catálogo."),
                );
              }}
            >
              Actualizar
            </button>
          </div>
          {loading ? (
            <p className="empty" role="status">
              Cargando productos…
            </p>
          ) : products.length === 0 ? (
            <p className="empty">No hay productos registrados.</p>
          ) : (
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="muted">#{product.id}</td>
                      <td>
                        <strong>{product.nombre}</strong>
                        <span className="table-category">
                          {product.category?.nombre || "General"}
                        </span>
                        <p className="table-description">
                          {product.descripcion || "Sin descripción"}
                        </p>
                      </td>
                      <td className="price-cell">{money(product.precio)}</td>
                      <td>
                        <div className="actions">
                          <button
                            aria-label={`Editar ${product.nombre}`}
                            onClick={() => edit(product)}
                            disabled={busy}
                          >
                            Editar
                          </button>
                          <button
                            className="danger-text"
                            aria-label={`Eliminar ${product.nombre}`}
                            onClick={() => setDeleting(product)}
                            disabled={busy}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
      {deleting && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <span className="eyebrow blue">CONFIRMAR OPERACIÓN</span>
            <h2 id="delete-title">¿Eliminar este producto?</h2>
            <p>
              Se eliminará <strong>{deleting.nombre}</strong> del catálogo.
            </p>
            <div className="modal-actions">
              <button
                autoFocus
                className="button secondary"
                onClick={() => setDeleting(null)}
                disabled={busy}
              >
                Cancelar
              </button>
              <button
                className="button danger"
                onClick={remove}
                disabled={busy}
              >
                {busy ? "Eliminando…" : "Confirmar eliminación"}
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
