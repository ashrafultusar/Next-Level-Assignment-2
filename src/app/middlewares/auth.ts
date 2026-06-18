import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../../config';

declare global {
    namespace Express {
        interface Request {
            user: JwtPayload;
        }
    }
}

const auth = (...requiredRoles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization?.split(' ')[1];

            if (!token) {
                return res.status(401).json({
                    success: false,
                    statusCode: 401,
                    message: 'You have no access to this route',
                });
            }

            const verifiedUser = jwt.verify(
                token,
                config.jwt_access_secret as string
            ) as JwtPayload;

            req.user = verifiedUser;

            if (requiredRoles.length && !requiredRoles.includes(verifiedUser.role)) {
                return res.status(403).json({
                    success: false,
                    statusCode: 403,
                    message: 'You have no access to this route',
                });
            }

            next();
        } catch (error) {
            next(error);
        }
    };
};

export default auth;
