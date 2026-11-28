const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define(
  "Role",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  },
  { tableName: "roles", timestamps: false },
);
