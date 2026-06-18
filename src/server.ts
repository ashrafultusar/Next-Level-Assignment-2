import app from './app';
import config from './config';
import { connectDB } from './config/db';
import { initializeSchema } from './app/utils/schema';

async function main() {
    try {
        await connectDB();
        await initializeSchema();

        const server = app.listen(config.port || 5000, () => {
            console.log(`Server is running on port ${config.port || 5000}`);
        });
    } catch (error) {
        console.log(error);
    }
}

main();
