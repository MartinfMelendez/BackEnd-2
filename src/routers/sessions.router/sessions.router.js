import { Router } from "express";
import sessionController from "../../controllers/session.controller.js";
import validarRegistro from "../../middlewares/validacion.middleware.js";

const sessionsRouter = Router();

sessionsRouter.get('/', sessionController.getAll)
sessionsRouter.post('/register', validarRegistro, sessionController.create)

export default sessionsRouter;