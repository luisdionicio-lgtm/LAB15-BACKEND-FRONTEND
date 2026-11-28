const Product = require("./Product");
const Category = require("./Category");
const User = require("./User");
const Role = require("./Role");
User.belongsTo(Role, { foreignKey: "RoleId", as: "role" });
Role.hasMany(User, { foreignKey: "RoleId" });
Product.belongsTo(Category, { foreignKey: "CategoryId", as: "category" });
Category.hasMany(Product, { foreignKey: "CategoryId" });
module.exports = { Product, Category, User, Role };
