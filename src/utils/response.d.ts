import { Response } from "express";
interface ResponseInterface<T> {
    res: Response;
    data?: T;
    message?: string;
    statusCode?: number;
    success?: boolean;
    error?: any;
}
export declare class ResponseService {
    response: <T>({ res, data, statusCode, success, message, error, }: ResponseInterface<T>) => Response;
}
export {};
//# sourceMappingURL=response.d.ts.map