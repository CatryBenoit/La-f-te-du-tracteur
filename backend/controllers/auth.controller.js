const authService = require('../services/auth.service');
const {RefreshToken} = require("../models");

exports.signUp = async (req, res) => {
    try {
        const {email, password, firstname, lastname, userTypeId} = req.body;

        if (!email) {
            return res.status(400).send({message: req.t("auth.signup.errors.missing_email")});
        } else if (!password) {
            return res.status(400).send({message: req.t("auth.signup.errors.missing_password")});
        } else if (!firstname) {
            return res.status(400).send({message: req.t("auth.signup.errors.missing_firstname")});
        } else if (!lastname) {
            return res.status(400).send({message: req.t("auth.signup.errors.missing_lastname")});
        } else if (!userTypeId) {
            return res.status(400).send({message: req.t("auth.signup.errors.missing_user_type")});
        }

        const result = await authService.signUp({email, password, firstname, lastname, userTypeId});

        if (!result.success) {
            return res.status(400).json({message: result.message});
        }

        res.status(201).json({message: req.t("auth.signup.success"), token: result.token});
    } catch (error) {
        res.status(500).json({message: req.t("errors.server")});
    }
};

exports.signIn = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email) {
            return res.status(400).send({message: req.t("auth.signin.errors.missing_email")});
        } else if (!password) {
            return res.status(400).send({message: req.t("auth.signin.errors.missing_password")});
        }

        const result = await authService.signIn({email, password});

        if (!result.success) {
            return res.status(400).json({message: result.message});
        }

        /*res.cookie('jwt', result.jwtToken, {
            httpOnly: true, sameSite: "none", maxAge: 60 * 60 * 24 * 1000
        })

        res.cookie("refreshToken", result.refreshToken, {
            httpOnly: true, sameSite: "none", maxAge: 60 * 60 * 24 * 7 * 1000
        });*/

        res.status(200).json({
            message: req.t("auth.signin.success"), data: {xsrfToken: result.xsrfToken, accessToken: result.jwtToken, refreshToken: result.refreshToken}
        });

    } catch (error) {
        res.status(500).json({message: req.t("errors.server")});
    }
};

exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json({ error: "Refresh token is required." });
        }

        const tokens = await authService.generateTokens(refreshToken);
        if (!tokens) {
            return res.status(401).json({ error: "Invalid or expired refresh token." });
        }

        res.status(200).json(tokens);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.signOut = async (req, res) => {
    try {
        const {refreshToken} = req.body;

        if (!refreshToken) {
            return res.status(400).json({message: req.t("auth.signout.errors.missing_refresh_token")});
        }

        const tokenExists = await RefreshToken.findOne({where: {token: refreshToken}});

        if (!tokenExists) {
            return res.status(403).json({message: req.t("auth.signout.errors.invalid_refresh_token")});
        }

        await RefreshToken.destroy({where: {token: refreshToken}});

        res.status(200).json({message: req.t("auth.signout.success")});
    } catch (error) {
        res.status(500).json({message: req.t("errors.server")});
    }
};
