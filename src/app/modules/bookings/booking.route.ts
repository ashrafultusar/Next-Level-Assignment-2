import { Router } from 'express';
import { BookingController } from './booking.controller';
import auth from '../../middlewares/auth';

const router = Router();

router.post('/', auth('admin', 'customer'), BookingController.createBooking);
router.get('/', auth('admin', 'customer'), BookingController.getBookings);
router.put('/:bookingId', auth('admin', 'customer'), BookingController.updateBooking);

export const BookingRoutes = router;
