import { Router } from 'express';
import { AuthController } from './auth.controller';
import validateRequest from '../../middlewares/validateRequest';
import { AuthValidation } from './auth.validation';

const router = Router();

router.post(
    '/signup',
    validateRequest(AuthValidation.signupZodSchema),
    AuthController.signup
);

router.post(
    '/signin',
    validateRequest(AuthValidation.signinZodSchema),
    AuthController.signin
);

export const AuthRoutes = router;
