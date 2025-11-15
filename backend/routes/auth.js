const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const { register, login, getProfile } = require("../controllers/authController");
const authenticateToken = require("../middleware/auth");

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array()[0].msg });
  }
  next();
};

// REGISTER
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be 6+ chars"),
    body("phone").notEmpty().withMessage("Phone is required"),
    body("address.city").notEmpty().withMessage("City is required"),
    validate,
  ],
  register
);

// LOGIN
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required"),
    validate,
  ],
  login
);

// GET PROFILE (Protected)
router.get("/me", authenticateToken, getProfile);

module.exports = router;