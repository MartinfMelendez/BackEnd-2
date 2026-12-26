import jwt from "jsonwebtoken";
import env from "../config/config.js";

export const generarJWT = (user) => {
    return jwt.sign({ user: { id: user.id ?? user._id, email: user.email, role: user.role } }, env.JWT_SECRET, {
        expiresIn:
            env.JWT_EXPIRES_IN
    });
};


export const verificarJWT = (token) => {
    return jwt.verify(token, env.JWT_SECRET);
};