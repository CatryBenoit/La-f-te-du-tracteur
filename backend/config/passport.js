const bcrypt = require("bcryptjs");
const LocalStrategy = require("passport-local").Strategy;
const {User} = require("../models");

module.exports = function (passport) {
    passport.use("local-signup", new LocalStrategy({
        usernameField: "email", passwordField: "password", passReqToCallback: true, session: false
    }, async (req, email, password, done) => {
        try {
            const existingUser = await User.findOne({where: {emailId: email}});
            if (existingUser) {
                return done(null, false, {message: "Email déjà pris"});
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
            const user = await User.findOne({where: {emailId: email}});
            if (!user) {
                return done(null, false, {message: "Email n'existe pas"});
            }

            const isValidPassword = bcrypt.compareSync(password, user.password);
            if (!isValidPassword) {
                return done(null, false, {message: "Mot de passe incorrect"});
            }

            return done(null, {user});
        } catch (err) {
            return done(err);
        }
    }));
};