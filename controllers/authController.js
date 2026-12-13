const crypto = require("crypto");
const path = require("path");
const PortalSession = require("../models/PortalSession");
const User = require("../models/User");
const { verifyPassword } = require("../utils/password");
const {
    SESSION_DURATION_MS,
    clearSessionCookie,
    hashSessionToken,
    setSessionCookie
} = require("../utils/sessionToken");

const roleHome = {
    admin: "/admin/dashboard",
    student: "/student/dashboard",
    teacher: "/teacher/dashboard",
    staff: "/staff/dashboard"
};

exports.showLogin = (req, res) => {
    if (req.user) return res.redirect(roleHome[req.user.role] || "/home");
    res.sendFile(path.join(__dirname, "..", "public", "login.html"));
};

exports.login = async (req, res, next) => {
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const role = typeof req.body.role === "string" ? req.body.role : "";

    if (!email || !password || password.length > 128 || !roleHome[role]) {
        return res.redirect(303, "/login?error=invalid&role=admin");
    }

    try {
        const user = await User.findOne({ email, role }).select("+passwordHash +passwordSalt");
        const validPassword = user && await verifyPassword(password, user.passwordHash, user.passwordSalt);

        if (!validPassword) {
            return res.redirect(303, `/login?error=invalid&role=${encodeURIComponent(role)}`);
        }

        if (req.sessionTokenHash) {
            await PortalSession.deleteOne({ tokenHash: req.sessionTokenHash });
        }

        const token = crypto.randomBytes(32).toString("base64url");
        await PortalSession.create({
            tokenHash: hashSessionToken(token),
            userId: user._id,
            expiresAt: new Date(Date.now() + SESSION_DURATION_MS)
        });

        setSessionCookie(res, req, token);
        return res.redirect(303, roleHome[user.role]);
    } catch (error) {
        return next(error);
    }
};

exports.logout = async (req, res, next) => {
    try {
        if (req.sessionTokenHash) {
            await PortalSession.deleteOne({ tokenHash: req.sessionTokenHash });
        }

        clearSessionCookie(res, req);
        return res.redirect(303, "/login?loggedOut=1");
    } catch (error) {
        return next(error);
    }
};
