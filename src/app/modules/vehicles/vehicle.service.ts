import { pool } from '../../../config/db';

const createVehicle = async (payload: any) => {
    const { vehicle_name, type, registration_number, daily_rent_price, availability_status = 'available' } = payload;
    const client = await pool.connect();
    try {
        const result = await client.query(
            `INSERT INTO vehicles (vehicle_name, type, registration_number, daily_rent_price, availability_status) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [vehicle_name, type, registration_number, daily_rent_price, availability_status]
        );
        return result.rows[0];
    } finally {
        client.release();
    }
};

const getAllVehicles = async () => {
    const client = await pool.connect();
    try {
        const result = await client.query('SELECT * FROM vehicles');
        return result.rows;
    } finally {
        client.release();
    }
};

const getVehicleById = async (id: string) => {
    const client = await pool.connect();
    try {
        const result = await client.query('SELECT * FROM vehicles WHERE id = $1', [id]);
        if (result.rows.length === 0) throw new Error('Vehicle not found');
        return result.rows[0];
    } finally {
        client.release();
    }
};

const updateVehicle = async (id: string, payload: any) => {
    const client = await pool.connect();
    try {
        const updates: string[] = [];
        const values: any[] = [];
        let idx = 1;

        for (const [key, value] of Object.entries(payload)) {
            updates.push(`${key} = $${idx++}`);
            values.push(value);
        }

        if (updates.length === 0) {
            const check = await client.query('SELECT * FROM vehicles WHERE id = $1', [id]);
            if (check.rows.length === 0) throw new Error('Vehicle not found');
            return check.rows[0];
        }

        updates.push(`updated_at = CURRENT_TIMESTAMP`);
        values.push(id);

        const result = await client.query(
            `UPDATE vehicles SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
            values
        );

        if (result.rows.length === 0) throw new Error('Vehicle not found');
        return result.rows[0];
    } finally {
        client.release();
    }
};

const deleteVehicle = async (id: string) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        // Check active bookings
        const activeBookings = await client.query(
            'SELECT id FROM bookings WHERE vehicle_id = $1 AND status = $2',
            [id, 'active']
        );

        if (activeBookings.rows.length > 0) {
            throw new Error('Cannot delete vehicle with active bookings');
        }

        const result = await client.query('DELETE FROM vehicles WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) throw new Error('Vehicle not found');

        await client.query('COMMIT');
        return null;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

export const VehicleService = {
    createVehicle,
    getAllVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
};
