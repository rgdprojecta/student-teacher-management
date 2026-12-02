const express = require("express");
const path = require("path");
const roleMiddleware = require("../middleware/roleMiddleware");
const router = express.Router();

router.use(roleMiddleware("admin"));

router.get("/", (req, res) => {
    res.redirect("/admin/dashboard?role=admin");
});

router.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "admin", "dashboard.html"));
});

router.get("/users", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "admin", "users.html"));
});

router.get("/settings", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "admin", "settings.html"));
});

router.use(express.static(path.join(__dirname, "..", "public", "admin")));

module.exports = router;
