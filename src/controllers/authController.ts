import { Request, Response } from "express";
import { LoginInterface } from "../types";
import { comparePassword, ResponseService, hashPassword } from "../utils";
import { AuthService, UserService } from "../services";
const responseService = new ResponseService();
const userService = new UserService();
const authService = new AuthService();
export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const body = req.body as LoginInterface;
      const userExists = await userService.userExists(body.email);
      if (!userExists) {
        return responseService.response({
          res,
          message: "User does't exists",
          statusCode: 404,
        });
      }
      const user = await userService.getUser(req.body);
      const passwordMatch = await comparePassword(
        user?.password as string,
        body.password
      );
      if (!passwordMatch) {
        return responseService.response({
          res,
          message: "Invalid email or password",
          statusCode: 400,
        });
      }

      // Handle both MongoDB (_id) and JSON DB (id)
      const userId = user?._id?.toString ? user._id.toString() : user?.id;

      const token = await authService.loginService({
        _id: userId as string,
        role: user?.role ?? ("user" as string),
      });
      return responseService.response({
        res,
        message: "Login Successfuly",
        statusCode: 200,
        data: token,
      });
    } catch (error) {
      const { message, stack } = error as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }

  async register(req: Request, res: Response) {
    try {
      const { email, password, role, name, gender, isActive } = req.body;
      
      const userExists = await userService.userExists(email);
      if (userExists) {
        return responseService.response({
          res,
          message: "User already exists",
          statusCode: 400,
        });
      }

      const hashedPassword = hashPassword(password);

      const newUser = await userService.createUser({
        email,
        password: hashedPassword,
        role: role || "user",
        name,
        gender,
        isActive: isActive !== undefined ? isActive : true,
      });

      return responseService.response({
        res,
        message: "User registered successfully",
        statusCode: 201,
        data: newUser,
      });
    } catch (error) {
      const { message, stack } = error as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }
}
