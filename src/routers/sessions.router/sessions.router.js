import { Router } from "express";
import sessionController from "../../controllers/session.controller.js";
import { validarRegistro, loginValidation } from "../../middlewares/validacion.middleware.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";

const sessionsRouter = Router();

sessionsRouter.get('/', sessionController.getAll)
sessionsRouter.get('/current', authMiddleware, sessionController.getCurrent)
sessionsRouter.get('/logout', authMiddleware, sessionController.logout)
sessionsRouter.post('/register', validarRegistro, sessionController.create)
sessionsRouter.post('/login', loginValidation, sessionController.login)

export default sessionsRouter;