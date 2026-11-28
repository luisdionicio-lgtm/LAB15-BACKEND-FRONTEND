const { DataTypes } = require("sequelize");
const db = require("../src/config/database");
const { Product, Category, User, Role } = require("../src/models");
const bcrypt = require("bcryptjs");
module.exports = async function prepare() {
  await Role.sync();
  await User.sync();
  await Category.sync();
  // Migración aditiva: conserva los productos existentes y nunca usa force ni alter.
  const qi = db.getQueryInterface();
  let columns;
  try {
    columns = await qi.describeTable("products");
  } catch (error) {
    if (error.original?.code !== "ER_NO_SUCH_TABLE") throw error;
  }
  if (columns) {
    if (!columns.CategoryId)
      await qi.addColumn("products", "CategoryId", {
        type: DataTypes.INTEGER,
        allowNull: true,
      });
    if (!columns.ImageUrl)
      await qi.addColumn("products", "ImageUrl", {
        type: DataTypes.STRING(2048),
        allowNull: true,
      });
  }
  await Product.sync();
  for (const nombre of ["ADMIN", "CUSTOMER"])
    await Role.findOrCreate({ where: { nombre } });
  for (const nombre of ["Laptops", "Periféricos", "Monitores", "Audio"])
    await Category.findOrCreate({ where: { nombre }, defaults: { nombre } });
  const products = await Product.findAll();
  for (const p of products) {
    if (p.CategoryId && p.ImageUrl) continue;
    const n = p.nombre.toLowerCase();
    const name = n.includes("laptop")
      ? "Laptops"
      : n.includes("monitor")
        ? "Monitores"
        : n.includes("audífono")
          ? "Audio"
          : "Periféricos";
    const category = await Category.findOne({ where: { nombre: name } });
    const file = n.includes("laptop")
      ? "laptop.jpg"
      : n.includes("monitor")
        ? "monitor.jpg"
        : n.includes("mouse")
          ? "mouse.png"
          : n.includes("teclado")
            ? "keyboard.jpg"
            : "headphones.png";
    await p.update({
      CategoryId: p.CategoryId || category.id,
      ImageUrl: p.ImageUrl || `/products/${file}`,
    });
  }
  for (const roleName of ["ADMIN", "CUSTOMER"]) {
    const email = process.env[`DEMO_${roleName}_EMAIL`],
      password = process.env[`DEMO_${roleName}_PASSWORD`];
    if (!email || !password) continue;
    const role = await Role.findOne({ where: { nombre: roleName } });
    const [user, created] = await User.findOrCreate({
      where: { email },
      defaults: {
        nombre: roleName === "ADMIN" ? "Administrador Nexo" : "Cliente Nexo",
        passwordHash: await bcrypt.hash(password, 12),
        RoleId: role.id,
      },
    });
    // No modificar contraseñas ni roles de cuentas existentes.
  }
};
