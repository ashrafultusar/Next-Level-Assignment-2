"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingService = void 0;
const db_1 = require("../../../config/db");
const createBooking = async (payload, currentUser) => {
    const { vehicle_id, rent_start_date, rent_end_date } = payload;
    let customer_id = payload.customer_id;
    if (currentUser.role === 'customer') {
        customer_id = currentUser.id;
    }
    if (!customer_id)
        throw new Error('Customer ID is required');
    const client = await db_1.pool.connect();
    try {
        await client.query('BEGIN');
        // Check vehicle availability
        const vehicleResult = await client.query('SELECT * FROM vehicles WHERE id = $1 FOR UPDATE', [vehicle_id]);
        if (vehicleResult.rows.length === 0)
            throw new Error('Vehicle not found');
        const vehicle = vehicleResult.rows[0];
        if (vehicle.availability_status !== 'available') {
            throw new Error('Vehicle is not available for booking');
        }
        const start = new Date(rent_start_date);
        const end = new Date(rent_end_date);
        const durationMs = end.getTime() - start.getTime();
        if (durationMs <= 0)
            throw new Error('End date must be after start date');
        const durationDays = Math.ceil(durationMs / (1000 * 60 * 60 * 24));
        const total_price = durationDays * Number(vehicle.daily_rent_price);
        // Insert booking
        const bookingResult = await client.query(`INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`, [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, 'active']);
        // Update vehicle
        await client.query("UPDATE vehicles SET availability_status = 'booked' WHERE id = $1", [vehicle_id]);
        await client.query('COMMIT');
        return bookingResult.rows[0];
    }
    catch (error) {
        await client.query('ROLLBACK');
        throw error;
    }
    finally {
        client.release();
    }
};
const getBookings = async (currentUser) => {
    const client = await db_1.pool.connect();
    try {
        if (currentUser.role === 'admin') {
            const result = await client.query('SELECT * FROM bookings');
            return result.rows;
        }
        else {
            const result = await client.query('SELECT * FROM bookings WHERE customer_id = $1', [currentUser.id]);
            return result.rows;
        }
    }
    finally {
        client.release();
    }
};
const updateBooking = async (id, action, currentUser) => {
    const client = await db_1.pool.connect();
    try {
        await client.query('BEGIN');
        const bookingRes = await client.query('SELECT * FROM bookings WHERE id = $1 FOR UPDATE', [id]);
        if (bookingRes.rows.length === 0)
            throw new Error('Booking not found');
        const booking = bookingRes.rows[0];
        if (currentUser.role === 'customer') {
            if (booking.customer_id !== currentUser.id)
                throw new Error('Unauthorized access to booking');
            if (action === 'cancel') {
                const now = new Date();
                const start = new Date(booking.rent_start_date);
                if (now >= start)
                    throw new Error('Cannot cancel a booking that has already started');
                await client.query("UPDATE bookings SET status = 'cancelled' WHERE id = $1", [id]);
                await client.query("UPDATE vehicles SET availability_status = 'available' WHERE id = $1", [booking.vehicle_id]);
            }
            else {
                throw new Error('Customers can only cancel bookings');
            }
        }
        else if (currentUser.role === 'admin') {
            if (action === 'return') {
                await client.query("UPDATE bookings SET status = 'returned' WHERE id = $1", [id]);
                await client.query("UPDATE vehicles SET availability_status = 'available' WHERE id = $1", [booking.vehicle_id]);
            }
            else if (action === 'cancel') {
                await client.query("UPDATE bookings SET status = 'cancelled' WHERE id = $1", [id]);
                await client.query("UPDATE vehicles SET availability_status = 'available' WHERE id = $1", [booking.vehicle_id]);
            }
            else {
                throw new Error('Invalid Admin Action');
            }
        }
        const updatedBooking = await client.query('SELECT * FROM bookings WHERE id = $1', [id]);
        await client.query('COMMIT');
        return updatedBooking.rows[0];
    }
    catch (error) {
        await client.query('ROLLBACK');
        throw error;
    }
    finally {
        client.release();
    }
};
exports.BookingService = {
    createBooking,
    getBookings,
    updateBooking,
};
