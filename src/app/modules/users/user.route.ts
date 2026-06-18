import { Router } from 'express';
import { UserController } from './user.controller';
import auth from '../../middlewares/auth';

const router = Router();

router.get('/', auth('admin'), UserController.getAllUsers);

// Admin can update anyone, Customer can update self (handled in service)
router.put('/:userId', auth('admin', 'customer'), UserController.updateUser);

router.delete('/:userId', auth('admin'), UserController.deleteUser);

export const UserRoutes = router;
