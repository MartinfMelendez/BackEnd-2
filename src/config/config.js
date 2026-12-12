import { config } from "dotenv";
config();
const variablesRequeridas = ["PORT", "MONGO_URL", "NODE_ENV", "JWT_SECRET", "JWT_EXPIRES_IN"];

for (let variable of variablesRequeridas) {
    if (!process.env[variable]) {
        throw new Error(`La variable de entorno ${variable} es requerida`)
    }
}


export default {
    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URL,
    NODE_ENV: process.env.NODE_ENV,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN
}
