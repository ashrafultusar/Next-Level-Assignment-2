import { Request, Response, NextFunction } from 'express';
import config from '../../config';

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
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
        stack: config.env !== 'production' ? err?.stack : undefined,
    });
};

export default globalErrorHandler;
