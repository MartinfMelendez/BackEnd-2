import APIError from "../utils/APIErrors.js";
import { verificarJWT } from "../utils/jwt.js";


export const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            throw new APIError("No token provided", 401);
        }

        const decoded = verificarJWT(token);
        req.user = decoded.user;
        next();
        if (!decoded) {
            throw new APIError("Invalid token", 401);
        }

    } catch (error) {
        next(error)
    }
}