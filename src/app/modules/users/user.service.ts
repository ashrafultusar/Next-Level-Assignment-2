import { pool } from '../../../config/db';

const getAllUsers = async () => {
    const client = await pool.connect();
    try {
        const result = await client.query(
            'SELECT id, name, email, phone, role, created_at, updated_at FROM users'
        );
        return result.rows;
    } finally {
        client.release();
    }
};

const updateUser = async (userId: string, payload: any, currentUser: any) => {
    const client = await pool.connect();
    try {
        // Determine target user
        const checkUser = await client.query('SELECT * FROM users WHERE id = $1', [userId]);
        if (checkUser.rows.length === 0) {
            throw new Error('User not found');
        }

        // Role checks
        if (currentUser.role !== 'admin' && currentUser.id !== userId) {
            throw new Error('You are not authorized to update this profile');
        }

        const updates: string[] = [];
        const values: any[] = [];
        let idx = 1;

        if (payload.name) {
            updates.push(`name = $${idx++}`);
            values.push(payload.name);
        }
        if (payload.phone) {
            updates.push(`phone = $${idx++}`);
            values.push(payload.phone);
        }
        if (payload.role && currentUser.role === 'admin') {
            updates.push(`role = $${idx++}`);
            values.push(payload.role);
        }

        if (updates.length === 0) {
            return checkUser.rows[0];
        }

        updates.push(`updated_at = CURRENT_TIMESTAMP`);
        values.push(userId);

        const query = `UPDATE users SET ${updates.join(', ')} WHERE id = $${idx} RETURNING id, name, email, phone, role`;

        const result = await client.query(query, values);
        return result.rows[0];
    } finally {
        client.release();
    }
};

const deleteUser = async (userId: string) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        // Check active bookings
        const activeBookings = await client.query(
            'SELECT id FROM bookings WHERE customer_id = $1 AND status = $2',
            [userId, 'active']
        );

        if (activeBookings.rows.length > 0) {
            throw new Error('Cannot delete user with active bookings');
        }

        const result = await client.query(
            'DELETE FROM users WHERE id = $1 RETURNING id',
            [userId]
        );

        if (result.rows.length === 0) {
            throw new Error('User not found');
        }

        await client.query('COMMIT');
        return null;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

export const UserService = {
    getAllUsers,
    updateUser,
    deleteUser,
};
