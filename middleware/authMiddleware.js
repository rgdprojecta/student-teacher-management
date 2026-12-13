const PortalSession = require("../models/PortalSession");
const { getSessionToken, hashSessionToken } = require("../utils/sessionToken");

async function authMiddleware(req, res, next) {
    const token = getSessionToken(req);
    if (!token) return next();

    try {
        const tokenHash = hashSessionToken(token);
        const session = await PortalSession.findOne({
            tokenHash,
            expiresAt: { $gt: new Date() }
        }).populate("userId", "displayName email role");

        if (!session || !session.userId) return next();

        req.user = {
            id: session.userId._id.toString(),
            displayName: session.userId.displayName,
            email: session.userId.email,
            role: session.userId.role
        };
        req.sessionTokenHash = tokenHash;
        return next();
    } catch (error) {
        return next(error);
    }
}

module.exports = authMiddleware;
