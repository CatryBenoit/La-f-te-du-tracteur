const passport = require('passport');
const {User, RefreshToken} = require('../models');
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const secretKey = process.env.JWT_SECRET

exports.signUp = async ({email, password, firstname, lastname, userTypeId}) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('local-signup', {session: false}, (err, user, info) => {
            if (err || !user) {
                console.log(err);
                return reject({success: false, message: info?.message || 'Erreur d\'inscription'});
            }

            resolve({success: true});
        })({body: {email, password, firstname, lastname, userTypeId}});
    });
};

exports.signIn = async ({email, password}) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('local-signin', {session: false}, async (err, user, info) => {
            if (err || !user) {
                return reject({success: false, message: info?.message || 'Erreur de connexion'});
            }

            let xsrfToken = crypto.randomBytes(32).toString("hex");

            let jwtToken = jwt.sign({
                id: user.id, userTypeId: user.userTypeId, xsrfToken
            }, secretKey, {expiresIn: "24h"});

            let refreshToken = await RefreshToken.createToken(user);

            resolve({
                success: true,
                xsrfToken,
                jwtToken,
                refreshToken,
                cookie: [{
                    name: 'jwt',
                    value: jwtToken,
                    secure: false,
                    options: {httpOnly: true, sameSite: 'none'}
                }, {name: 'refreshToken', value: refreshToken, options: {httpOnly: true, sameSite: 'none'}}]
            });
        })({body: {email, password}});
    });
};

exports.generateTokens = async (refreshToken) => {
    try {
        const storedToken = await RefreshToken.findOne({ where: { token: refreshToken } });
        if (!storedToken) return null;

        if (RefreshToken.verifyExpiration(storedToken)) {
            await RefreshToken.revokeToken(refreshToken);
            return null;
        }

        const user = await User.findByPk(storedToken.userId);
        if (!user) return null;

        const xsrfToken = require('crypto').randomBytes(32).toString('hex');
        const jwtToken = jwt.sign({ id: user.id, userTypeId: user.userTypeId, xsrfToken }, secretKey, { expiresIn: '24h' });

        await RefreshToken.revokeToken(refreshToken);

        const newRefreshToken = await RefreshToken.createToken(user);

        return {
            accessToken: jwtToken,
            refreshToken: newRefreshToken
        };
    } catch (error) {
        return null;
    }
};

exports.signOut = async ({refreshToken}) => {
    await RefreshToken.destroy({where: {token: refreshToken}});
}
