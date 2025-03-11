const passport = require('passport');
const { RefreshToken } = require('../models');
const jwt = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET

exports.signUp = async ({email, password, firstname, lastname, userTypeId}) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('local-signup', {session: false}, (err, user, info) => {
            if (err || !user) {
                console.log(err);
                return reject({success: false, message: info.message || 'Erreur d\'inscription'});
            }

            resolve({success: true});
        })({body: {email, password, firstname, lastname, userTypeId}});
    });
};

exports.signIn = async ({email, password}) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('local-signin', {session: false}, async (err, user, info) => {
            if (err || !user) {
                return reject({success: false, message: info.message || 'Erreur de connexion'});
            }

            console.log("User ID:", user.id);
            console.log("User Type ID:", user.userTypeId);


            let token = jwt.sign({id: user.id, userTypeId: user.userTypeId}, secretKey, {expiresIn: "24h"});
            let refreshToken = await RefreshToken.createToken(user);
            console.log("here", refreshToken);

            resolve({success: true, token, refreshToken});
        })({body: {email, password}});
    });
};

exports.signOut = async ({refreshToken}) => {
    await RefreshToken.destroy({ where: { token: refreshToken } });
}
