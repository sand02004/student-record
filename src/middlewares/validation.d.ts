import { ObjectSchema } from "joi";
import { Request, Response, NextFunction } from "express";
export declare enum Type {
    BODY = "body",
    PARAMS = "params",
    QUERY = "query"
}
interface JoiRequestType<T> {
    schema: ObjectSchema<T>;
    type: Type;
}
export declare const validationMiddleware: <T>({ schema, type, }: JoiRequestType<T>) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.d.ts.map