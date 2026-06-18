"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingRoutes = void 0;
const express_1 = require("express");
const booking_controller_1 = require("./booking.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = (0, express_1.Router)();
router.post('/', (0, auth_1.default)('admin', 'customer'), booking_controller_1.BookingController.createBooking);
router.get('/', (0, auth_1.default)('admin', 'customer'), booking_controller_1.BookingController.getBookings);
router.put('/:bookingId', (0, auth_1.default)('admin', 'customer'), booking_controller_1.BookingController.updateBooking);
exports.BookingRoutes = router;
