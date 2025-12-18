import joi from "joi";
interface ValidationSchema {
    name: string;
    age: number;
    isActive: boolean;
}
export declare const createStudentValidationSchema: joi.ObjectSchema<ValidationSchema>;
export {};
//# sourceMappingURL=joiValidation.d.ts.map