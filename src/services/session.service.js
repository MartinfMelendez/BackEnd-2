import SessionRepository from "../repositories/session.repository.js";
import { createHash, compareHash } from "../utils/password.js";
import { generarJWT } from "../utils/jwt.js";
import APIError from "../utils/APIErrors.js";
class SessionService {
    constructor() {
        this.repository = new SessionRepository()
    }

    async create(data) {
        const { first_name, last_name, email, password } = data


        const pass = password.trim()
        const passHash = await createHash(pass)

        const existe = await this.repository.getByEmail(email)

        if (existe) {
            throw new APIError('Email ya se encuentra registrado', 409)
        }
        const usuarioNormalizado = {
            first_name: first_name,
            last_name: last_name,
            email: email,
            password: passHash
        }

        const newUser = await this.repository.create(usuarioNormalizado)

        return {
            first_name: newUser.first_name,
            last_name: newUser.last_name,
            email: newUser.email
        }

    }

    async getAll() {
        const allUser = await this.repository.getAll();

        return allUser.map(user => ({
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email
        }))
    }

    async login(email, password) {
        const user = await this.repository.getByEmail(email)
        if (!user) {
            throw new APIError('Credenciales inválidas', 401)
        }
        const isValidPassword = await compareHash(password, user.password)
        if (!isValidPassword) {
            throw new APIError('Credenciales inválidas', 401)
        }

        const userData = {
            id: user._id,
            email: user.email,
            role: user.role,
        }

        const token = generarJWT(userData)

        return {
            "accesstoken": token,
            user: { id: user._id, email: user.email, role: user.role }
        }

    }
}
const sessionService = new SessionService();

export default sessionService;