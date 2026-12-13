const User = require("../models/User");
const { hashPassword } = require("../utils/password");

async function bootstrapAdmin() {
    const email = (process.env.BOOTSTRAP_ADMIN_EMAIL || "").trim().toLowerCase();
    const password = process.env.BOOTSTRAP_ADMIN_PASSWORD || "";
    const existingAdmin = await User.exists({ role: "admin" });

    if (existingAdmin) return;

    if (!email && !password) {
        console.warn("No admin account exists. Set BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD to create the first admin.");
        return;
    }

    if (!email || !password) {
        throw new Error("Set both BOOTSTRAP_ADMIN_EMAIL and BOOTSTRAP_ADMIN_PASSWORD to create the first admin.");
    }

    if (password.length < 12) {
        throw new Error("BOOTSTRAP_ADMIN_PASSWORD must be at least 12 characters long.");
    }

    if (password.length > 128) {
        throw new Error("BOOTSTRAP_ADMIN_PASSWORD must be 128 characters or fewer.");
    }

    const existingAccount = await User.findOne({ email });
    if (existingAccount) {
        throw new Error("BOOTSTRAP_ADMIN_EMAIL is already used by a non-admin account.");
    }

    const credentials = await hashPassword(password);
    await User.create({
        displayName: "Campus Administrator",
        email,
        role: "admin",
        ...credentials
    });

    console.log(`Created initial admin account for ${email}`);
}

module.exports = bootstrapAdmin;
