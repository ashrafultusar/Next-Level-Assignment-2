import { Pool } from 'pg';
import config from './index';

export const pool = new Pool({
    connectionString: config.database_url,
});

export const connectDB = async () => {
    try {
        await pool.connect();
        console.log('PostgreSQL database connected successfully');
    } catch (error) {
        console.error('Database connection failed', error);
        process.exit(1);
    }
}
