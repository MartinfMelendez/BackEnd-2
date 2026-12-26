import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy } from 'passport-jwt';
import APIError from '../utils/APIErrors.js'

import env from "./config.js";

import sessionService from "../services/session.service.js";

passport.use('register', new LocalStrategy({
    usernameField: 'email',
    passReqToCallback: true
},
    async (req, email, password, done) => {
        try {
            const { first_name, last_name } = req.body
            const user = { first_name, last_name, email, password }
            return done(null, await sessionService.create(user))
        } catch (error) {
            return done(error)
        }

    }))


passport.use('login', new LocalStrategy({
    usernameField: 'email',
    passReqToCallback: true
},
    async (eq, email, password, done) => {
        try {
            const result = await sessionService.login(email, password)
            return done(null, result)
        } catch (error) {
            return done(error)
        }
    }))


const cookieExtractor = req => {
    let token = null

    if (req && req.cookies) {
        token = req.cookies.currentUser
    }
    return token
}

passport.use('current', new JwtStrategy({ jwtFromRequest: cookieExtractor, secretOrKey: env.JWT_SECRET }, async (jwtPayload, done) => {

    try {
        const user = jwtPayload.user;
        if (!user) {
            return done(new APIError("Usuario no autenticado", 401))
        }
        return done(null, {
            id: user.id ?? user._id,
            email: user.email,
            role: user.role
        });
    } catch (error) {
        return done(error)
    }
}))
