import { CreateUsersInterface } from "../types";
import { Request, Response } from "express";
import { AuthRequestInterface } from "../middlewares";
export declare class UserController {
    createUser(req: CreateUsersInterface, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getAllUsers(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    UserProfile(req: AuthRequestInterface, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=userController.d.ts.map