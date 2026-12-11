import { Router } from "express";
import sessionController from "../../controllers/session.controller.js";
import { validarRegistro, validarLogin } from "../../middlewares/validacion.middleware.js";

const sessionsRouter = Router();

sessionsRouter.get('/', sessionController.getAll)
sessionsRouter.post('/register', validarRegistro, sessionController.create)
sessionsRouter.post('/login', validarLogin, sessionController.login)

export default sessionsRouter;