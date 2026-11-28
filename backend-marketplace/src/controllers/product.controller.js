const { Product, Category } = require("../models");
const send = (res, status, message, data = null) =>
  res.status(status).json({ success: status < 400, message, data });
const serialize = (product) => ({
  ...product.toJSON(),
  precio: Number(product.precio),
});
function validId(req, res) {
  if (
    !/^[1-9]\d*$/.test(req.params.id) ||
    !Number.isSafeInteger(Number(req.params.id))
  ) {
    send(res, 400, "El ID debe ser un entero positivo.");
    return false;
  }
  return true;
}
function payload(body) {
  const { nombre, precio, descripcion, CategoryId, ImageUrl } = body || {};
  if (
    CategoryId != null &&
    (!Number.isSafeInteger(Number(CategoryId)) || Number(CategoryId) < 1)
  )
    throw new Error("Categoría inválida.");
  if (
    ImageUrl != null &&
    (typeof ImageUrl !== "string" ||
      ImageUrl.length > 2048 ||
      !(ImageUrl.startsWith("/products/") || /^https:\/\//.test(ImageUrl)))
  )
    throw new Error(
      "La imagen debe ser una URL HTTPS o un recurso de /products/.",
    );
  if (
    typeof nombre !== "string" ||
    !nombre.trim() ||
    nombre.trim().length > 100
  )
    throw new Error("El nombre es obligatorio y admite hasta 100 caracteres.");
  if (
    !["string", "number"].includes(typeof precio) ||
    !/^\d+(\.\d{1,2})?$/.test(String(precio)) ||
    Number(precio) > 99999999.99
  )
    throw new Error(
      "El precio debe ser un número entre 0 y 99999999.99, con hasta 2 decimales.",
    );
  if (
    descripcion != null &&
    (typeof descripcion !== "string" ||
      Buffer.byteLength(descripcion, "utf8") > 65535)
  )
    throw new Error("La descripción debe ser texto de hasta 65535 bytes.");
  return {
    nombre: nombre.trim(),
    precio: Number(precio),
    descripcion: descripcion?.trim() || null,
    ...(CategoryId !== undefined
      ? { CategoryId: CategoryId == null ? null : Number(CategoryId) }
      : {}),
    ...(ImageUrl !== undefined ? { ImageUrl: ImageUrl || null } : {}),
  };
}
exports.getProducts = async (req, res) => {
  const products = await Product.findAll({
    where: req.query.category
      ? { CategoryId: Number(req.query.category) || -1 }
      : {},
    include: [{ model: Category, as: "category" }],
    order: [["id", "ASC"]],
  });
  send(res, 200, "Productos consultados.", products.map(serialize));
};
exports.getProductById = async (req, res) => {
  if (!validId(req, res)) return;
  const product = await Product.findByPk(req.params.id, {
    include: [{ model: Category, as: "category" }],
  });
  if (!product) return send(res, 404, "Producto no encontrado.");
  send(res, 200, "Producto consultado.", serialize(product));
};
exports.createProduct = async (req, res) => {
  let data;
  try {
    data = payload(req.body);
  } catch (error) {
    return send(res, 400, error.message);
  }
  if (data.CategoryId && !(await Category.findByPk(data.CategoryId)))
    return send(res, 400, "Categoría no encontrada.");
  const product = await Product.create(data);
  send(res, 201, "Producto registrado.", serialize(product));
};
exports.updateProduct = async (req, res) => {
  if (!validId(req, res)) return;
  const product = await Product.findByPk(req.params.id, {
    include: [{ model: Category, as: "category" }],
  });
  if (!product) return send(res, 404, "Producto no encontrado.");
  let data;
  try {
    data = payload(req.body);
  } catch (error) {
    return send(res, 400, error.message);
  }
  if (data.CategoryId && !(await Category.findByPk(data.CategoryId)))
    return send(res, 400, "Categoría no encontrada.");
  await product.update(data);
  send(res, 200, "Producto actualizado.", serialize(product));
};
exports.deleteProduct = async (req, res) => {
  if (!validId(req, res)) return;
  const product = await Product.findByPk(req.params.id, {
    include: [{ model: Category, as: "category" }],
  });
  if (!product) return send(res, 404, "Producto no encontrado.");
  await product.destroy();
  send(res, 200, "Producto eliminado.");
};
