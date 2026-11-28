const { Sequelize } = require("sequelize");
require("dotenv").config({ quiet: true });
for (const key of ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"]) {
  if (!process.env[key])
    throw new Error(`Falta configurar ${key} en backend-marketplace/.env`);
}
if (process.env.DB_SSL !== "true")
  throw new Error("TiDB Cloud requiere DB_SSL=true.");
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    dialect: "mysql",
    dialectOptions: {
      ssl: { require: true, rejectUnauthorized: true, minVersion: "TLSv1.2" },
    },
    logging: false,
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
  },
);
module.exports = sequelize;
