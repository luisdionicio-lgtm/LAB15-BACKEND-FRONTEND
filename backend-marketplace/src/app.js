const express = require("express");
const cors = require("cors");
const app = express();
app.set("trust proxy", 1);
app.use(require("helmet")());
const origins = (process.env.FRONTEND_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((x) => x.trim());
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || origins.includes(origin)) return cb(null, true);
      const e = new Error("Origen no permitido.");
      e.status = 403;
      cb(e);
    },
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);
app.use(express.json({ limit: "100kb" }));
app.get("/", (req, res) =>
  res.json({
    success: true,
    message: "API Mini Marketplace operativa.",
    data: { products: "/api/products" },
  }),
);
app.get("/health", (req, res) =>
  res.json({
    success: true,
    message: "Nexo API disponible.",
    data: { status: "ok" },
  }),
);
app.use("/api/auth", require("./routes/auth"));
app.get(
  "/api/categories",
  require("./middleware/auth").authenticate,
  async (req, res) => {
    const categories = await require("./models").Category.findAll({
      order: [["id", "ASC"]],
    });
    res.json({
      success: true,
      message: "Categorías consultadas.",
      data: categories,
    });
  },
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
      : [403, 413].includes(error.status)
        ? error.status
        : 500;
  console.error("Error de solicitud:", error.name);
  res.status(status).json({
    success: false,
    message:
      status === 403
        ? "Origen no permitido."
        : status === 400
          ? "Datos inválidos."
          : status === 413
            ? "Solicitud demasiado grande."
            : "No se pudo completar la operación.",
    data: null,
  });
});
module.exports = app;
