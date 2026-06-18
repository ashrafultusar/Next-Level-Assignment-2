"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../../../config/db");
const config_1 = __importDefault(require("../../../config"));
const signup = async (payload) => {
    const { name, email, password, phone, role = 'customer' } = payload;
    const lowercaseEmail = email.toLowerCase();
    // Hash password
    const hashedPassword = await bcrypt_1.default.hash(password, Number(config_1.default.bcrypt_salt_rounds || 10));
    const client = await db_1.pool.connect();
    try {
        const emailCheck = await client.query('SELECT id FROM users WHERE email = $1', [lowercaseEmail]);
        if (emailCheck.rows.length > 0) {
            throw new Error('Email already exists');
        }
        const result = await client.query(`INSERT INTO users (name, email, password, phone, role) 
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, phone, role`, [name, lowercaseEmail, hashedPassword, phone, role]);
        return result.rows[0];
    }
    finally {
        client.release();
    }
};
const signin = async (payload) => {
    const { email, password } = payload;
    const lowercaseEmail = email.toLowerCase();
    const client = await db_1.pool.connect();
    try {
        const userResult = await client.query('SELECT * FROM users WHERE email = $1', [lowercaseEmail]);
        const user = userResult.rows[0];
        if (!user) {
            throw new Error('User does not exist!');
        }
        const isPasswordMatched = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordMatched) {
            throw new Error('Incorrect password');
        }
        const jwtPayload = {
            id: user.id,
            email: user.email,
            role: user.role,
        };
        const token = jsonwebtoken_1.default.sign(jwtPayload, config_1.default.jwt_access_secret, {
            expiresIn: config_1.default.jwt_access_expires_in,
        });
        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
            },
        };
    }
    finally {
        client.release();
    }
};
exports.AuthService = {
    signup,
    signin,
};
