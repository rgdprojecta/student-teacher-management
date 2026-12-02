const express = require("express");
const path = require("path");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(roleMiddleware("student"));

router.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "student", "dashboard.html"));
});

router.get("/grades", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "student", "grades.html"));
});

router.get("/enrollment", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "public", "student", "enrollment.html"));
});

router.get("/", (req, res) => {
    res.json([
        { id: 1, name: "Juan Dela Cruz" },
        { id: 2, name: "Maria Santos" }
    ]);
});

router.use(express.static(path.join(__dirname, "..", "public", "student")));

router.get("/:id", (req, res) => {
    res.json({
        message: "Student ID requested!",
        studentid: req.params.id
    });
});

module.exports = router;
