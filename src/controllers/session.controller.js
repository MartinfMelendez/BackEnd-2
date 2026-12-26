import sessionService from "../services/session.service.js"
import { generarJWT, verificarJWT } from "../utils/jwt.js"
import env from '../config/config.js'

class SessionController {
    async getAll(req, res, next) {
        try {
            const users = await sessionService.getAll()
            res.status(200).json({ "status": "Success", "payload": users })
        } catch (error) {
            next(error)
        }
    }

    async create(req, res, next) {
        try {

            res.status(201).json({ "status": "Success", "message": "Usuario registrado correctamente", "payload": req.user })
        } catch (error) {
            next(error)
        }
    }

    async login(req, res, next) {
        try {

            const token = generarJWT(req.user)

            res.cookie('currentUser', token, {
                httpOnly: true,
                maxAge: 60 * 60 * 1000,
                sameSite: 'lax'
            })

            res.status(200).json({ "status": "Success", "message": "Login exitoso", "payload": token })
        } catch (error) {
            next(error)
        }
    }

    async getCurrent(req, res, next) {
        try {

            res.status(200).json({
                status: 'success',
                message: 'Usuario autenticado correctamente',
                payload: req.user
            })
        } catch (error) {

            next(error)
        }
    }

    async logout(req, res, next) {
        try {
            res.clearCookie('currentUser');
            res.status(200).json({ status: 'success', message: 'Logout exitoso' });
        } catch (error) {
            next(error);
        }

    }
}

const sessionController = new SessionController();

export default sessionController;