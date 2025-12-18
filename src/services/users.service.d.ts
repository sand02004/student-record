import { UserInterface } from "../types";
export declare class UserService {
    userExists: (email: string) => Promise<boolean>;
    createUser: (user: UserInterface) => Promise<{
        password: undefined;
        _id: import("mongoose").Types.ObjectId;
        $locals: Record<string, unknown>;
        $op: "save" | "validate" | "remove" | null;
        $where: Record<string, unknown>;
        baseModelName?: string;
        collection: import("mongoose").Collection;
        db: import("mongoose").Connection;
        errors?: import("mongoose").Error.ValidationError;
        isNew: boolean;
        schema: import("mongoose").Schema;
        __v: number;
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        createdAt: NativeDate;
        updatedAt: NativeDate;
        isActive?: boolean | null;
        id: string;
    }>;
    getAllUsers: () => Promise<(import("mongoose").Document<unknown, {}, {
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps, {
        id: string;
    }, {
        timestamps: true;
    }> & Omit<{
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    })[]>;
    getUser({ email }: {
        email: string;
    }): Promise<(import("mongoose").Document<unknown, {}, {
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps, {
        id: string;
    }, {
        timestamps: true;
    }> & Omit<{
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }) | null>;
    getUserById(id: string): Promise<(import("mongoose").Document<unknown, {}, {
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps, {
        id: string;
    }, {
        timestamps: true;
    }> & Omit<{
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=users.service.d.ts.map