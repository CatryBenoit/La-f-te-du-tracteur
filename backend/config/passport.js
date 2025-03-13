const bcrypt = require("bcryptjs");
const LocalStrategy = require("passport-local").Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const {User} = require("../models");

const secretKey = process.env.JWT_SECRET;

module.exports = function (passport) {
    passport.use("local-signup", new LocalStrategy({
        usernameField: "email", passwordField: "password", passReqToCallback: true, session: false
    }, async (req, email, password, done) => {
        try {
            const existingUser = await User.findOne({where: {emailId: email}});
            if (existingUser) {
                return done(null, false, {message: req.t("auth.signup.errors.email_already_exists")});
            }

            const newUser = await User.create({
                emailId: email,
                firstName: req.body.firstname,
                lastName: req.body.lastname,
                password: password,
                userTypeId: req.body.userTypeId
            });

            return done(null, newUser);
        } catch (err) {
            return done(err);
        }
    }));

    passport.use("local-signin", new LocalStrategy({
        usernameField: "email", passwordField: "password", passReqToCallback: true, session: false
    }, async (req, email, password, done) => {
        try {
            const user = await User.findOne({
                where: {emailId: email}, attributes: ['id', 'emailId', 'userTypeId', 'password']
            });
            if (!user) {
                return done(null, false, {message: req.t("auth.signin.errors.email_not_found")});
            }

            const isValidPassword = bcrypt.compareSync(password, user.password);
            if (!isValidPassword) {
                return done(null, false, {message: req.t("auth.signin.errors.incorrect_password")});
            }

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    }));

    const opts = {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), secretOrKey: secretKey
    };

    passport.use(new JwtStrategy(opts, async (jwtPayload, done) => {
        try {
            const user = await User.findByPk(jwtPayload.id);

            if (!user) {
                await console.log("pas d'utilisateur trouvé");
                return done(null, false);
            }

            /*let xsrfTokenFromRequest = jwtPayload.xsrfToken;
            const xsrfTokenFromHeader = req.headers['x-xsrf-token'];
            console.log(xsrfTokenFromRequest);
            console.log(xsrfTokenFromHeader);

            if (xsrfTokenFromRequest !== xsrfTokenFromHeader) {
                console.log("XSRF token mismatch");
                return done(null, false);
            }*/

            return done(null, user);
        } catch (err) {
            return done(err, false);
        }
    }));
};
