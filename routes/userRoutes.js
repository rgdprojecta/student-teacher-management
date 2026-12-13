const express = require("express");
const roleMiddleware = require("../middleware/roleMiddleware");
const { createUser, deleteUser, listUsers } = require("../controllers/userController");

const router = express.Router();

router.use(roleMiddleware("admin"));
router.get("/", listUsers);
router.post("/", createUser);
router.delete("/:id", deleteUser);

module.exports = router;
