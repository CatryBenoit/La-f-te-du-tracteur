const express = require('express');
const router = express.Router();

// Import des contrôleurs
const authController = require('../controllers/auth.controller');

// Route pour l'inscription
router.post('/signup', authController.signUp);

// Route pour la connexion
router.post('/signin', authController.signIn);

// Route pour la déconnexion
router.post('/logout', authController.signOut)

module.exports = router;
