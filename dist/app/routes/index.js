"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_route_1 = require("../modules/auth/auth.route");
const user_route_1 = require("../modules/users/user.route");
const vehicle_route_1 = require("../modules/vehicles/vehicle.route");
const booking_route_1 = require("../modules/bookings/booking.route");
const router = (0, express_1.Router)();
const moduleRoutes = [
    { path: '/auth', route: auth_route_1.AuthRoutes },
    { path: '/users', route: user_route_1.UserRoutes },
    { path: '/vehicles', route: vehicle_route_1.VehicleRoutes },
    { path: '/bookings', route: booking_route_1.BookingRoutes },
];
moduleRoutes.forEach((route) => router.use(route.path, route.route));
exports.default = router;
