import { StudentInterface } from "../types";
export declare const createUser: ({ name, age, isActive, }: {
    name: string;
    age: number;
    isActive: boolean;
}) => StudentInterface;
export declare const getAllUser: () => StudentInterface[];
export declare const findUser: ({ userId, }: {
    userId: string;
}) => StudentInterface | boolean;
//# sourceMappingURL=students.service.d.ts.map