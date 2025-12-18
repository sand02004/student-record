import { AuthRequestInterface } from "./authMiddleware";
import { Response, NextFunction } from "express";
export declare const roleMiddleware: (reqRole: "admin" | "user" | "all") => (req: AuthRequestInterface, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
//# sourceMappingURL=roleMiddleware.d.ts.map