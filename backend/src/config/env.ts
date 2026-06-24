import dotenv from "dotenv";
dotenv.config();

const requiredEnvVar = [
    "PORT",
    "DB_HOST",
    "DB_PORT",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME"
    ] as const

for(const envVar of requiredEnvVar){
    if (!process.env[envVar]) {
        throw new Error(`Missing env variable ${envVar}`);
    }
}

export const env = {
    port : Number(process.env.PORT) || 8001,
    dbHost : process.env.DB_HOST as string,
    dbPort : Number(process.env.DB_PORT),
    dbUser : process.env.DB_USER,
    dbPassword : process.env.DB_PASSWORD as string,
    dbName : process.env.DB_NAME as string
}