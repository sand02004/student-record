import express, { Router } from "express";
import { createStudent, getAllStudents, getStudent } from "../controllers";

const studentRouter: Router = express.Router();

studentRouter.post("", createStudent);

studentRouter.get("", getAllStudents);
studentRouter.get("/:studentId", getStudent);

export { studentRouter };
