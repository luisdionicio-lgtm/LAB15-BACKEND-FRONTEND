require("dotenv").config({ quiet: true });
const sequelize = require("./config/database");
const app = require("./app");
require("./models");
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
  throw new Error("JWT_SECRET requiere al menos 32 caracteres.");
async function start() {
  try {
    await sequelize.authenticate();
    console.log(
      "Conexión real con TiDB Cloud establecida mediante MySQL y TLS verificado.",
    );
    await require("../database/prepare")();
    console.log("Tabla products sincronizada sin operaciones destructivas.");
    const server = app.listen(Number(process.env.PORT || 3001), () =>
      console.log(`Backend: http://localhost:${process.env.PORT || 3001}`),
    );
    const shutdown = () =>
      server.close(async () => {
        await sequelize.close();
        process.exit(0);
      });
    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
    server.on("error", (error) => {
      console.error("No se pudo iniciar el puerto:", error.code);
      process.exit(1);
    });
  } catch (error) {
    console.error(
      "No se pudo conectar con TiDB Cloud:",
      error.name,
      error.original?.code || "Revise su configuración y acceso de red.",
    );
    await sequelize.close();
    process.exit(1);
  }
}
start();
