const crypto = require("crypto");

const COOKIE_NAME = "campus_session";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

function hashSessionToken(token) {
    return crypto.createHash("sha256").update(token).digest("hex");
}

function getSessionToken(req) {
    const cookieHeader = req.headers.cookie;
    if (!cookieHeader) return null;

    for (const part of cookieHeader.split(";")) {
        const separator = part.indexOf("=");
        if (separator < 0) continue;

        const name = part.slice(0, separator).trim();
        if (name === COOKIE_NAME) {
            return part.slice(separator + 1).trim() || null;
        }
    }

    return null;
}

function setSessionCookie(res, req, token) {
    const parts = [
        `${COOKIE_NAME}=${token}`,
        "Path=/",
        "HttpOnly",
        "SameSite=Lax",
        `Max-Age=${Math.floor(SESSION_DURATION_MS / 1000)}`
    ];

    if (process.env.NODE_ENV === "production" || req.secure || req.headers["x-forwarded-proto"] === "https") {
        parts.push("Secure");
    }

    res.append("Set-Cookie", parts.join("; "));
}

function clearSessionCookie(res, req) {
    const parts = [
        `${COOKIE_NAME}=`,
        "Path=/",
        "HttpOnly",
        "SameSite=Lax",
        "Max-Age=0",
        "Expires=Thu, 01 Jan 1970 00:00:00 GMT"
    ];

    if (process.env.NODE_ENV === "production" || req.secure || req.headers["x-forwarded-proto"] === "https") {
        parts.push("Secure");
    }

    res.append("Set-Cookie", parts.join("; "));
}

module.exports = {
    SESSION_DURATION_MS,
    clearSessionCookie,
    getSessionToken,
    hashSessionToken,
    setSessionCookie
};
