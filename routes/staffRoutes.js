const express = require("express");
const path = require("path");
const roleMiddleware = require("../middleware/roleMiddleware");
const router = express.Router();

router.use(roleMiddleware("staff"));

router.get("/", (req, res) => {
    res.redirect("/staff/dashboard?role=staff");
});

router.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "staff", "dashboard.html"));
});

router.get("/records", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "staff", "records.html"));
});

router.get("/services", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "staff", "services.html"));
});

router.use(express.static(path.join(__dirname, "..", "public", "staff")));

module.exports = router;
