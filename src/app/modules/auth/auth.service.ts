import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../../../config/db';
import config from '../../../config';

const signup = async (payload: any) => {
    const { name, email, password, phone, role = 'customer' } = payload;
    const lowercaseEmail = email.toLowerCase();

    // Hash password
    const hashedPassword = await bcrypt.hash(
        password,
        Number(config.bcrypt_salt_rounds || 10)
    );

    const client = await pool.connect();
    try {
        const emailCheck = await client.query('SELECT id FROM users WHERE email = $1', [lowercaseEmail]);
        if (emailCheck.rows.length > 0) {
            throw new Error('Email already exists');
        }

        const result = await client.query(
            `INSERT INTO users (name, email, password, phone, role) 
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, phone, role`,
            [name, lowercaseEmail, hashedPassword, phone, role]
        );

        return result.rows[0];
    } finally {
        client.release();
    }
};

const signin = async (payload: any) => {
    const { email, password } = payload;
    const lowercaseEmail = email.toLowerCase();

    const client = await pool.connect();
    try {
        const userResult = await client.query('SELECT * FROM users WHERE email = $1', [lowercaseEmail]);
        const user = userResult.rows[0];

        if (!user) {
            throw new Error('User does not exist!');
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password);
        if (!isPasswordMatched) {
            throw new Error('Incorrect password');
        }

        const jwtPayload = {
            id: user.id,
            email: user.email,
            role: user.role,
        };

        const token = jwt.sign(jwtPayload, config.jwt_access_secret as string, {
            expiresIn: config.jwt_access_expires_in,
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
    } finally {
        client.release();
    }
};

export const AuthService = {
    signup,
    signin,
};
