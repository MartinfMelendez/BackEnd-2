import APIError from "../utils/APIErrors.js";
import { registrarValidacion, validarLogin } from "../utils/registrarValidacion.js";

const validarRegistro = (req, res, next) => {
    const result = registrarValidacion.safeParse(req.body);
    if (!result.success) {
        return next(new APIError("Error de validación", 400, result.error.flatten().fieldErrors));
    }
    req.body = result.data;
    next()
};

const loginValidation = (req, res, next) => {
    const result = validarLogin.safeParse(req.body);
    if (!result.success) {
        return next(new APIError("Error de validación", 400, result.error.flatten().fieldErrors));
    }
    req.body = result.data;
    next()
};

export { validarRegistro, loginValidation };