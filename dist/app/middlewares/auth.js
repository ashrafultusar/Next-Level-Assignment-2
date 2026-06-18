"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../../config"));
const auth = (...requiredRoles) => {
    return async (req, res, next) => {
        try {
            const token = req.headers.authorization?.split(' ')[1];
            if (!token) {
                return res.status(401).json({
                    success: false,
                    statusCode: 401,
                    message: 'You have no access to this route',
                });
            }
            const verifiedUser = jsonwebtoken_1.default.verify(token, config_1.default.jwt_access_secret);
            req.user = verifiedUser;
            if (requiredRoles.length && !requiredRoles.includes(verifiedUser.role)) {
                return res.status(403).json({
                    success: false,
                    statusCode: 403,
                    message: 'You have no access to this route',
                });
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
exports.default = auth;
