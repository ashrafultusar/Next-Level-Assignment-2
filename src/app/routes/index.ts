import { Router } from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';
import { UserRoutes } from '../modules/users/user.route';
import { VehicleRoutes } from '../modules/vehicles/vehicle.route';
import { BookingRoutes } from '../modules/bookings/booking.route';

const router = Router();

const moduleRoutes: { path: string; route: Router }[] = [
    { path: '/auth', route: AuthRoutes },
    { path: '/users', route: UserRoutes },
    { path: '/vehicles', route: VehicleRoutes },
    { path: '/bookings', route: BookingRoutes },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
