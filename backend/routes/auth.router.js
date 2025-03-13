const express = require('express');
const passport = require('passport');
const router = express.Router();
const checkRole = require('../middlewares/checkRole.middleware');

const authController = require('../controllers/auth.controller');

/**
 * @swagger
 * /auth/signup:
 *   post:
 *     summary: User registration
 *     description: Allows a user to register by providing their email, password and others information.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - firstname
 *               - lastname
 *               - userTypeId
 *             properties:
 *               email:
 *                 type: string
 *                 example: "John@Doe.com"
 *               password:
 *                 type: string
 *                 example: "MotDePasse123!"
 *               firstname:
 *                 type: string
 *                 example: "John"
 *               lastname:
 *                 type: string
 *                 example: "Doe"
 *               userTypeId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: User successfully created
 *         content:
 *           application/json:
 *             example:
 *               message: "Registration successful"
 *       400:
 *         description: "Registration error (ex: missing email)"
 *         content:
 *           application/json:
 *             example:
 *               message: "Missing email"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               message: "Server error"
 */
router.post('/signup', authController.signUp);

/**
 * @swagger
 * /auth/signin:
 *   post:
 *     summary: User login
 *     description: Allows a user to log in by providing their email and password.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "user@example.com"
 *               password:
 *                 type: string
 *                 example: "Password123!"
 *     responses:
 *       200:
 *         description: Successful login, returns a JWT token and a refreshToken
 *         content:
 *           application/json:
 *             example:
 *               message: "Login successful"
 *               token: "eyJhbGciOiJIUzI1NiIsInR..."
 *               refreshToken: "d2FsbG9wZ..."
 *       400:
 *         description: Incorrect email or password
 *         content:
 *           application/json:
 *             example:
 *               message: "Incorrect password"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               message: "Server error"
 */
router.post('/signin', authController.signIn);

/**
 * @swagger
 * /refresh-token:
 *   post:
 *     summary: Refresh access token
 *     tags:
 *       - Authentication
 *     description: Refresh the access token using a valid refresh token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 description: The refresh token.
 *     responses:
 *       200:
 *         description: Successfully refreshed access token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   description: The new access token.
 *                 refreshToken:
 *                   type: string
 *                   description: The new refresh token.
 *       400:
 *         description: Bad request, refresh token missing.
 *       403:
 *         description: Invalid or expired refresh token.
 *       500:
 *         description: Internal server error.
 */
router.post('/refresh-token', authController.refreshToken);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: User logout
 *     description: Allows a user to log out by revoking their refreshToken.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: "d2FsbG9wZ..."
 *     responses:
 *       200:
 *         description: Successful logout
 *         content:
 *           application/json:
 *             example:
 *               message: "Logout successful"
 *       400:
 *         description: Missing refreshToken
 *         content:
 *           application/json:
 *             example:
 *               message: "Missing refresh token"
 *       403:
 *         description: Invalid refreshToken
 *         content:
 *           application/json:
 *             example:
 *               message: "Invalid Refresh Token"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             example:
 *               message: "Server error"
 */
router.post('/logout', authController.signOut)

/**
 * @swagger
 * /auth/test:
 *   get:
 *     summary: Test de l'authentification et du rôle
 *     description: Vérifie si l'utilisateur est authentifié avec un token JWT valide et possède le rôle autorisé.
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Succès - Accès autorisé
 *         content:
 *           application/json:
 *             example:
 *               message: "Accès autorisé"
 *               user:
 *                 id: 1
 *                 email: "test@email.com"
 *                 userTypeId: 1
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *         content:
 *           application/json:
 *             example:
 *               message: "Unauthorized"
 *       403:
 *         description: Accès refusé - Rôle non autorisé
 *         content:
 *           application/json:
 *             example:
 *               message: "Accès refusé : rôle non autorisé"
 */
router.get('/test', passport.authenticate('jwt', { session: false }),
    checkRole([1]),
    (req, res) => {
        res.status(200).json({ message: 'Accès autorisé', user: req.user });
    });


module.exports = router;
