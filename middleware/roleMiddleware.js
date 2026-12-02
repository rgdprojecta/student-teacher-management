function roleMiddleware(allowedRole) {
    return function (req, res, next) {
        const userRole = req.query.role;

        if (userRole === allowedRole) {
            next();
        } else {
            res.status(403).json({
                message: "Access denied. This page belongs to another user group."
            });
        }
    };
}

module.exports = roleMiddleware;
