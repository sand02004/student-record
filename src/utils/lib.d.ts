export declare const hashPassword: (password: string) => string;
interface GenerateTokenPayload {
    id: string;
    role: string;
}
export declare const comparePassword: (db_password: string, password: string) => Promise<boolean>;
export declare const generateToken: ({ id, role }: GenerateTokenPayload) => Promise<string>;
export declare const validateToken: (token: string) => Promise<void>;
export {};
//# sourceMappingURL=lib.d.ts.map