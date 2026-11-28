const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Product = sequelize.define(
  "Product",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true, len: [1, 100] },
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0, max: 99999999.99 },
    },
    descripcion: { type: DataTypes.TEXT, allowNull: true },
    CategoryId: { type: DataTypes.INTEGER, allowNull: true },
    ImageUrl: { type: DataTypes.STRING(2048), allowNull: true },
  },
  { tableName: "products", timestamps: true },
);
module.exports = Product;
