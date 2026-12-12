import sessionService from "../services/session.service.js"
import { registrarValidacion } from "../utils/registrarValidacion.js"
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

            const data = req.body
            const newUser = await sessionService.create(data)
            res.status(201).json({ "status": "Success", "payload": newUser })
        } catch (error) {
            next(error)
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body
            const user = await sessionService.login(email, password)
            res.cookie('currentUser', user.accesstoken, {
                httpOnly: true,
                maxAge: 60 * 60 * 1000,
                sameSite: 'lax'
            })
            res.status(200).json({ "status": "Success", "message": "Login exitoso", "payload": user })
        } catch (error) {
            next(error)
        }
    }

    async getCurrent(req, res, next) {
        try {

            res.status(200).json({
                status: 'success',
                message: 'Usuario actual obtenido correctamente',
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