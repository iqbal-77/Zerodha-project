require("dotenv").config();
const jwt = require("jsonwebtoken");

module.exports.createSecretToken = (id) => {
  return jwt.sign({ id }, import.meta.env.JWT_SECRET, {
    expiresIn: 3 * 24 * 60 * 60,
  });
};