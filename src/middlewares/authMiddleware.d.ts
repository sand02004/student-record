import { Request, Response, NextFunction } from "express";
interface UserDetails {
    sub: string;
    role: string;
    iat: number;
    exp: number;
}
export interface AuthRequestInterface extends Request {
    user?: UserDetails;
}
export declare const authMiddleware: (req: AuthRequestInterface, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export {};
//# sourceMappingURL=authMiddleware.d.ts.map