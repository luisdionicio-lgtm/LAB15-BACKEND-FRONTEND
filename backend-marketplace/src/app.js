const express = require("express");
const cors = require("cors");
const app = express();
app.use(
  cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000" }),
);
app.use(express.json({ limit: "100kb" }));
app.get("/", (req, res) =>
  res.json({
    success: true,
    message: "API Mini Marketplace operativa.",
    data: { products: "/api/products" },
  }),
);
app.use("/api/products", require("./routes/products"));
app.use((req, res) =>
  res
    .status(404)
    .json({ success: false, message: "Ruta no encontrada.", data: null }),
);
// Express 5 envía los rechazos de los controladores async a este middleware.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status =
    error.type === "entity.parse.failed" ||
    error.name === "SequelizeValidationError"
      ? 400
      : error.status === 413
        ? 413
        : 500;
  console.error("Error de solicitud:", error.name);
  res
    .status(status)
    .json({
      success: false,
      message:
        status === 400
          ? "Datos inválidos."
          : status === 413
            ? "Solicitud demasiado grande."
            : "No se pudo completar la operación.",
      data: null,
    });
});
module.exports = app;
