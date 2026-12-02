const express = require("express");
const router = express.Router();

const {
    createTeacher,
    getTeachers,
    getTeacherByEmail,
    getTeacherById,
    updateTeacher,
    deleteTeacher
} = require("../controllers/teacherController");

router.post("/", createTeacher);
router.get("/", getTeachers);
router.get("/search", getTeacherByEmail);
router.get("/:id", getTeacherById);
router.put("/:id", updateTeacher);
router.delete("/:id", deleteTeacher);

module.exports = router;
