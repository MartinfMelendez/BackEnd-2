import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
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

