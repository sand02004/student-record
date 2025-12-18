import schema from "mongoose";
export declare const UserSchema: schema.Schema<any, schema.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, schema.Document<unknown, {}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, {
    id: string;
}, schema.ResolveSchemaOptions<{
    timestamps: true;
}>> & Omit<{
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    [path: string]: schema.SchemaDefinitionProperty<undefined, any, any>;
} | {
    [x: string]: schema.SchemaDefinitionProperty<any, any, schema.Document<unknown, {}, {
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & schema.DefaultTimestampProps, {
        id: string;
    }, schema.ResolveSchemaOptions<{
        timestamps: true;
    }>> & Omit<{
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & schema.DefaultTimestampProps & {
        _id: schema.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}>;
export declare const UserModal: schema.Model<{
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, {}, {}, {
    id: string;
}, schema.Document<unknown, {}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, {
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
} & schema.DefaultTimestampProps & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, schema.Schema<any, schema.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, schema.Document<unknown, {}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps, {
    id: string;
}, schema.ResolveSchemaOptions<{
    timestamps: true;
}>> & Omit<{
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
} & schema.DefaultTimestampProps & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    [path: string]: schema.SchemaDefinitionProperty<undefined, any, any>;
} | {
    [x: string]: schema.SchemaDefinitionProperty<any, any, schema.Document<unknown, {}, {
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & schema.DefaultTimestampProps, {
        id: string;
    }, schema.ResolveSchemaOptions<{
        timestamps: true;
    }>> & Omit<{
        name?: string | null;
        email?: string | null;
        role?: "admin" | "student" | "user" | null;
        gender?: "male" | "female" | "other" | null;
        password?: string | null;
        isActive?: boolean | null;
    } & schema.DefaultTimestampProps & {
        _id: schema.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}>, {
    name?: string | null;
    email?: string | null;
    role?: "admin" | "student" | "user" | null;
    gender?: "male" | "female" | "other" | null;
    password?: string | null;
    isActive?: boolean | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: schema.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=User.d.ts.map