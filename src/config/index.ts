export interface ServerInterface {
    port: number;
    prefix:string;
    jwtsecret: string;
}
export const config: ServerInterface ={
    port: Number(process.env.PORT || 8000 ),
    prefix: String(process.env.PREFIX || "/api/v1"),
    jwtsecret: String(process.env.JWT_SECRET),
};

export * from "./database"