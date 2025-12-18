import * as zod from "zod";
export declare const CreateStudentValidationSchemaWithZod: zod.ZodObject<{
    name: zod.ZodString;
    age: zod.ZodNumber;
    isActive: zod.ZodDefault<zod.ZodBoolean>;
}, zod.z.core.$strip>;
export type ValidationSchemaWithZodType = zod.infer<typeof CreateStudentValidationSchemaWithZod>;
//# sourceMappingURL=zodValidation.d.ts.map