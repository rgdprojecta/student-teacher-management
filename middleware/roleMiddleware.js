const dashboardPaths = {
    admin: "/admin/dashboard",
    student: "/student/dashboard",
    teacher: "/teacher/dashboard",
    staff: "/staff/dashboard"
};

function roleMiddleware(allowedRole) {
    return function (req, res, next) {
        const isHtmlManagementPage = ["/api/addStudent", "/api/addTeacher"].includes(req.baseUrl);
        const isJsonApi = req.baseUrl.startsWith("/api/") && !isHtmlManagementPage;

        if (!req.user) {
            if (isJsonApi) {
                return res.status(401).json({ message: "Please sign in to continue." });
            }

            return res.redirect(`/login?role=${encodeURIComponent(allowedRole)}`);
        }

        if (req.user.role !== allowedRole) {
            if (isJsonApi) {
                return res.status(403).json({ message: "Your account does not have access to this resource." });
            }

            return res.redirect(dashboardPaths[req.user.role] || "/home");
        }

        return next();
    };
}

module.exports = roleMiddleware;
