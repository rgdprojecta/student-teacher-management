const crypto = require("crypto");
const { promisify } = require("util");

const scrypt = promisify(crypto.scrypt);
const HASH_LENGTH = 64;

async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = await scrypt(password, salt, HASH_LENGTH);
    return {
        passwordSalt: salt,
        passwordHash: hash.toString("hex")
    };
}

async function verifyPassword(password, passwordHash, passwordSalt) {
    const expectedHash = Buffer.from(passwordHash, "hex");
    const actualHash = await scrypt(password, passwordSalt, HASH_LENGTH);

    return expectedHash.length === actualHash.length &&
        crypto.timingSafeEqual(expectedHash, actualHash);
}

module.exports = { hashPassword, verifyPassword };
