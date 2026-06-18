"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.pool = void 0;
const pg_1 = require("pg");
const index_1 = __importDefault(require("./index"));
exports.pool = new pg_1.Pool({
    connectionString: index_1.default.database_url,
});
const connectDB = async () => {
    try {
        await exports.pool.connect();
        console.log('PostgreSQL database connected successfully');
    }
    catch (error) {
        console.error('Database connection failed', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
