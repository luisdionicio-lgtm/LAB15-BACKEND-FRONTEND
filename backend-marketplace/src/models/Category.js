const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define(
  "Category",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(70), allowNull: false, unique: true },
  },
  { tableName: "categories", timestamps: true },
);
