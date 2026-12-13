const express = require("express");
const { login, logout, showLogin } = require("../controllers/authController");

const router = express.Router();

router.get("/login", showLogin);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
