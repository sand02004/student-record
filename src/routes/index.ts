import express, { Router } from "express";
import { studentRouter } from "./students";
import { userRoute } from "./user";
import { authRoute } from "./auth";

const mainRouter = express.Router();
mainRouter.use("/students", studentRouter);
mainRouter.use("/users", userRoute);
mainRouter.use("/auth", authRoute);

export { mainRouter };
