const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { rateLimit } = require("express-rate-limit");
const { User, Role } = require("../models");
const { authenticate } = require("../middleware/auth");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Demasiados intentos. Intenta en unos minutos.",
    data: null,
  },
});
function session(user, role) {
  return {
    user: { id: user.id, nombre: user.nombre, email: user.email, role },
    token: jwt.sign({ role }, process.env.JWT_SECRET, {
      subject: String(user.id),
      expiresIn: "2h",
      issuer: "nexo-marketplace",
      audience: "nexo-web",
      algorithm: "HS256",
    }),
  };
}
router.post("/register", limiter, async (req, res) => {
  const { nombre, email, password } = req.body || {};
  if (
    typeof nombre !== "string" ||
    !nombre.trim() ||
    nombre.trim().length > 100 ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 190 ||
    typeof password !== "string" ||
    password.length < 10 ||
    password.length > 72
  )
    return res
      .status(400)
      .json({
        success: false,
        message:
          "Indica un nombre, correo válido y contraseña de 10 a 72 caracteres.",
        data: null,
      });
  const normalized = email.trim().toLowerCase();
  if (await User.findOne({ where: { email: normalized } }))
    return res
      .status(409)
      .json({
        success: false,
        message: "Ya existe una cuenta con ese correo.",
        data: null,
      });
  const role = await Role.findOne({ where: { nombre: "CUSTOMER" } });
  try {
    const user = await User.create({
      nombre: nombre.trim(),
      email: normalized,
      passwordHash: await bcrypt.hash(password, 12),
      RoleId: role.id,
    });
    res
      .status(201)
      .json({
        success: true,
        message: "Cuenta creada correctamente.",
        data: session(user, "CUSTOMER"),
      });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError")
      return res
        .status(409)
        .json({
          success: false,
          message: "Ya existe una cuenta con ese correo.",
          data: null,
        });
    throw error;
  }
});
router.post("/login", limiter, async (req, res) => {
  const { email, password } = req.body || {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.length > 190 ||
    password.length > 72
  )
    return res
      .status(400)
      .json({
        success: false,
        message: "Completa el correo y la contraseña.",
        data: null,
      });
  const user = await User.unscoped().findOne({
    where: { email: email.trim().toLowerCase() },
    include: [{ model: Role, as: "role" }],
  });
  const hash =
    user?.passwordHash ||
    "$2b$12$Yxk1gGXrBLtWJe99J1RZ.e5A4Qzc6OWOdC2FAMWEnWc4LVx5Shh4O";
  const valid = await bcrypt.compare(password, hash);
  if (!user || !valid)
    return res
      .status(401)
      .json({
        success: false,
        message: "Correo o contraseña incorrectos.",
        data: null,
      });
  res.json({
    success: true,
    message: "Sesión iniciada.",
    data: session(user, user.role.nombre),
  });
});
router.get("/me", authenticate, (req, res) =>
  res.json({ success: true, message: "Sesión verificada.", data: req.user }),
);
module.exports = router;
