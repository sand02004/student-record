import {
  Type,
  validationMiddleware,
  authMiddleware,
  roleMiddleware,
} from "../middlewares";
import { UserSchemaValidation } from "../schemas";
import express, { Router } from "express";
import { UserController } from "../controllers";

const userRoute: Router = express.Router();
const userController = new UserController();
userRoute.post(
  "",
  validationMiddleware({
    schema: UserSchemaValidation,
    type: Type.BODY,
  }),
  userController.createUser
);
userRoute.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  userController.getAllUsers
);
userRoute.get(
  "/users/profile",
  authMiddleware,
  roleMiddleware("all"),
  userController.UserProfile
);

export { userRoute };
