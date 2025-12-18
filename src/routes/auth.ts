import express, { Router } from "express";

import { LoginValidation } from "../schemas";
import { Type, validationMiddleware } from "../middlewares";
import { AuthController } from "../controllers/authController";
const authController = new AuthController();
const authRoute: Router = express.Router();
authRoute.post(
  "",
  validationMiddleware({
    schema: LoginValidation,
    type: Type["BODY"],
  }),
  (req, res) => authController.login(req, res)
);
authRoute.post("/register", (req, res) => authController.register(req, res));

export { authRoute };
