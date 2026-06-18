"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = __importDefault(require("../../config"));
const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Something went wrong!';
    return res.status(statusCode).json({
        success: false,
        message,
        errorMessages: [
            {
                path: '',
                message: err.message,
            },
        ],
        stack: config_1.default.env !== 'production' ? err?.stack : undefined,
    });
};
exports.default = globalErrorHandler;
