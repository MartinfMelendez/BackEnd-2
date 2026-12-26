import APIError from "../utils/APIErrors.js";
import { verificarJWT } from "../utils/jwt.js";


export const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.currentUser;
        if (!token) {
            throw new APIError("Usuario no autenticado", 401);
        }

        const decoded = verificarJWT(token);

        if (!decoded) {
            throw new APIError("Invalid token", 401);
        }
        req.user = decoded.user;
        next();
    } catch (error) {
        next(error)
    }
}