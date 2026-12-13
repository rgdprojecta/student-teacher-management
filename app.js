require("dotenv").config();

const express = require("express");
const path = require("path");
const Student = require("./models/Student");
const connectDB = require("./config/database");
const bootstrapAdmin = require("./config/bootstrapAdmin");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const authRoutes = require("./routes/authRoutes");
const studentPortalRoutes = require("./routes/studentPortalRoutes");
const adminRoutes = require("./routes/adminRoutes");
const teacherPortalRoutes = require("./routes/teacherPortalRoutes");
const staffRoutes = require("./routes/staffRoutes");
const userRoutes = require("./routes/userRoutes");
const studentDatabaseRoutes = require("./routes/studentDatabaseRoutes");
const studentRoute = require("./routes/studentRoute");
const teacherRoute = require("./routes/teacherRoute");
const teacherDatabaseRoutes = require("./routes/teacherDatabaseRoutes");
const maintenanceMiddleware = require("./middleware/maintenanceMiddleware");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.set("trust proxy", 1);

function requestLogger(req, res, next) {
    console.log(req.method, req.url);
    next();
}

function checkVIPAccess(req, res, next) {
    const accessCode = req.query.code;

    if (accessCode === "rosalie123") {
        next();
    } else {
        res.status(403).json({ message: "Access Denied!" });
    }
}

app.use(requestLogger);
app.use(maintenanceMiddleware);
app.use(express.json({ limit: "100kb" }));
// read form data.
app.use(express.urlencoded({ extended: true }));

app.use(authMiddleware);
app.use(authRoutes);
app.use("/admin", adminRoutes);
app.use("/student", studentPortalRoutes);
app.use("/teacher", teacherPortalRoutes);
app.use("/staff", staffRoutes);
app.use("/api/users", userRoutes);
app.use("/api/students", roleMiddleware("admin"), studentRoute);
app.use("/api/teachers", roleMiddleware("admin"), teacherRoute);

// Router ng student form.
app.use("/api/addStudent", roleMiddleware("admin"), studentDatabaseRoutes);
app.use("/api/addTeacher", roleMiddleware("admin"), teacherDatabaseRoutes);

app.get("/styles.css", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "styles.css"));
});

app.get("/", (req, res) => {
    res.redirect("/login");
});

app.get("/home", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "home.html"));
});

app.get("/home.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "home.html"));
});

app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "about.html"));
});

app.get("/about.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "about.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.get("/contact.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.get("/maintenance.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "maintenance.html"));
});

app.get("/VIPMember", checkVIPAccess, (req, res) => {
    res.send("Welcome to VIP Page");
});

app.get("/api/message", (req, res) => {
    res.status(200).json({ message: "API is working" });
});

app.get("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({
            error: "Student ID must be a positive Integer"
        });
    }

    res.status(200).json({
        method: req.method,
        path: req.path,
        studentId,
        course: req.query.course,
        message: "Valid Student ID"
    });
});

app.get("/search", (req, res) => {
    res.json({
        Course: req.query.course,
        YearLevel: req.query.year
    });
});

app.get("/student-search", roleMiddleware("admin"), async (req, res) => {
    try {
        const course = req.query.course;

        if (!course) {
            return res.status(400).json({ error: "Please Enter a course query parameter" });
        }

        const results = await Student.find({ course });
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve students",
            error: error.message
        });
    }
});

app.get("/students/:name/:course", (req, res) => {
    res.send("Welcome " + req.params.name + " to the course: " + req.params.course);
});

app.use((req, res, next) => {
    res.status(404).json({ message: "API endpoint not found" });
});

app.use(errorHandler);


async function startServer() {
    try {
        await connectDB();
        await bootstrapAdmin();

        app.listen(process.env.PORT || 3000, () => {
            console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
        });
    } catch (error) {
        console.error("Database connection failed", error.message);
        process.exit(1);
    }
}

startServer();
