import { z } from 'zod';

const signupZodSchema = z.object({
    body: z.object({
        name: z.string({ required_error: 'Name is required' }),
        email: z.string({ required_error: 'Email is required' }).email(),
        password: z
            .string({ required_error: 'Password is required' })
            .min(6, 'Password must be at least 6 characters'),
        phone: z.string({ required_error: 'Phone is required' }),
        role: z.enum(['admin', 'customer']).optional(),
    }),
});

const signinZodSchema = z.object({
    body: z.object({
        email: z.string({ required_error: 'Email is required' }).email(),
        password: z.string({ required_error: 'Password is required' }),
    }),
});

export const AuthValidation = {
    signupZodSchema,
    signinZodSchema,
};
