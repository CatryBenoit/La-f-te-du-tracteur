const authService = require('../services/auth.service');
const {RefreshToken} = require("../models");

exports.signUp = async (req, res) => {
    try {
        const {email, password, firstname, lastname, userTypeId} = req.body;

        const result = await authService.signUp({email, password, firstname, lastname, userTypeId});

        if (!result.success) {
            return res.status(400).json({message: result.message});
        }

        res.status(201).json({message: 'Utilisateur créé avec succès', token: result.token});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.signIn = async (req, res) => {
    try {
        const {email, password} = req.body;

        const result = await authService.signIn({email, password});

        if (!result.success) {
            return res.status(400).json({message: result.message});
        }

        res.status(200).json({message: 'Connexion réussie', token: result.token, refreshToken: result.refreshToken});
    } catch (error) {
        res.status(500).json({message: "Erreur serveur"});
    }
};

exports.signOut = async (req, res) => {
    try {
        const {refreshToken} = req.body;

        if (!refreshToken) {
            return res.status(400).json({message: "Refresh Token est requis"});
        }

        const tokenExists = await RefreshToken.findOne({where: {token: refreshToken}});

        if (!tokenExists) {
            return res.status(403).json({message: "Refresh Token invalide"});
        }

        await RefreshToken.destroy({where: {token: refreshToken}});

        res.status(200).json({message: "Déconnexion réussie"});
    } catch (error) {
        res.status(500).json({message: "Erreur serveur"});
    }
};
