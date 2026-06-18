"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
// Parsers
app.use(express_1.default.json());
app.use((0, cors_1.default)());
// Application Routes
// app.use('/api/v1', router);
app.get('/', (req, res) => {
    res.send('Vehicle Rental System API is running...');
});
// Global Error Handler
// app.use(globalErrorHandler);
// Not Found Route
// app.use(notFound);
exports.default = app;
