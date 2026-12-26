import { Router } from "express";
import passport from "passport";
import "../../config/passport.config.js";
import sessionController from "../../controllers/session.controller.js";
import { validarRegistro, loginValidation } from "../../middlewares/validacion.middleware.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";

const sessionsRouter = Router();

sessionsRouter.get('/', sessionController.getAll)
sessionsRouter.get('/current', passport.authenticate('current', { session: false }), sessionController.getCurrent)
sessionsRouter.get('/logout', passport.authenticate('current', { session: false }), sessionController.logout)
sessionsRouter.post('/register', validarRegistro, passport.authenticate('register', { session: false }), sessionController.create)
sessionsRouter.post('/login', loginValidation, passport.authenticate('login', { session: false }), sessionController.login)

export default sessionsRouter;