import APIError from "../utils/APIErrors.js";
import { registrarValidacion } from "../utils/registrarValidacion.js";

const validarRegistro = (req, res, next) => {
    const result = registrarValidacion.safeParse(req.body);
    if (!result.success) {
        return next(new APIError("Error de validación", 400, result.error.flatten().fieldErrors));
    }
    next()
};

export default validarRegistro;