const jwt = require("jsonwebtoken");
const { User, Role } = require("../models");
const failure = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });
exports.authenticate = async (req, res, next) => {
  const match = /^Bearer (.+)$/.exec(req.headers.authorization || "");
  if (!match) return failure(res, 401, "Inicia sesión para continuar.");
  let payload;
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "nexo-marketplace",
      audience: "nexo-web",
    });
  } catch {
    return failure(res, 401, "La sesión no es válida o ha vencido.");
  }
  const user = await User.findByPk(payload.sub, {
    include: [{ model: Role, as: "role" }],
  });
  if (!user) return failure(res, 401, "La sesión ya no está disponible.");
  req.user = {
    id: user.id,
    nombre: user.nombre,
    email: user.email,
    role: user.role.nombre,
  };
  next();
};
exports.authorize =
  (...roles) =>
  (req, res, next) =>
    roles.includes(req.user.role)
      ? next()
      : failure(res, 403, "No tienes permisos para esta operación.");
