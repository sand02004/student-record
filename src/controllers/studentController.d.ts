import { Request, Response } from "express";
import { CreateStudentsRequest, GetStudentIdParamsReq } from "../types";
export declare const createStudent: (req: CreateStudentsRequest, res: Response) => Response<any, Record<string, any>> | undefined;
export declare const getAllStudents: (req: Request, res: Response) => void;
export declare const getStudent: (req: GetStudentIdParamsReq, res: Response) => void;
//# sourceMappingURL=studentController.d.ts.map