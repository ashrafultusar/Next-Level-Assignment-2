"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingController = void 0;
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const booking_service_1 = require("./booking.service");
const createBooking = (0, catchAsync_1.default)(async (req, res) => {
    const result = await booking_service_1.BookingService.createBooking(req.body, req.user);
    (0, sendResponse_1.default)(res, { statusCode: 201, success: true, message: 'Booking created successfully', data: result });
});
const getBookings = (0, catchAsync_1.default)(async (req, res) => {
    const result = await booking_service_1.BookingService.getBookings(req.user);
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Bookings retrieved successfully', data: result });
});
const updateBooking = (0, catchAsync_1.default)(async (req, res) => {
    const { action } = req.body; // e.g. { action: 'cancel' } or { action: 'return' }
    const result = await booking_service_1.BookingService.updateBooking(req.params.bookingId, action, req.user);
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Booking updated successfully', data: result });
});
exports.BookingController = {
    createBooking,
    getBookings,
    updateBooking,
};
