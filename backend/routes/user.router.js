const express = require('express');
const userController = require('../controllers/user.controller');
const passport = require('passport');
const upload = require("../middlewares/uploadMiddleware");

const router = express.Router();

/**
 * @swagger
 * /user:
 *   get:
 *     summary: Get the authenticated user's details
 *     description: Fetches details of the authenticated user using the JWT from the authorization header.
 *     tags: [User]
 *     security:
 *       - Bearer: []
 *     responses:
 *       200:
 *         description: Successfully retrieved user details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   description: The user's ID
 *                   example: 1
 *                 firstName:
 *                   type: string
 *                   description: The user's first name
 *                   example: John
 *                 lastName:
 *                   type: string
 *                   description: The user's last name
 *                   example: Doe
 *                 email:
 *                   type: string
 *                   description: The user's email address
 *                   example: john.doe@example.com
 *       401:
 *         description: Unauthorized. Invalid or missing JWT token.
 *       404:
 *         description: User not found.
 *       500:
 *         description: Server error.
 *
 * components:
 *   securitySchemes:
 *     Bearer:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */
router.get('/', passport.authenticate('jwt', {session: false}), userController.getUser);

/**
 * @swagger
 * /user:
 *   put:
 *     summary: Update the authenticated user's information
 *     description: Updates the authenticated user's first name, last name, and email. Requires a valid JWT token.
 *     security:
 *       - BearerAuth: []
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 description: The updated first name of the user.
 *                 example: John
 *               lastName:
 *                 type: string
 *                 description: The updated last name of the user.
 *                 example: Doe
 *               emailId:
 *                 type: string
 *                 format: email
 *                 description: The updated email of the user.
 *                 example: john.doe@example.com
 *     responses:
 *       200:
 *         description: User successfully updated.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 firstName:
 *                   type: string
 *                   example: John
 *                 lastName:
 *                   type: string
 *                   example: Doe
 *                 emailId:
 *                   type: string
 *                   example: john.doe@example.com
 *       400:
 *         description: Bad request. Missing required fields.
 *       401:
 *         description: Unauthorized. No valid JWT token provided.
 *       404:
 *         description: User not found.
 *       500:
 *         description: Internal server error.
 */
router.put('/', passport.authenticate('jwt', {session: false}), upload.single('imageUrl'), userController.updateUser);

/**
 * @swagger
 * /user/change-password:
 *   put:
 *     summary: Change authenticated user's password
 *     description: Allows an authenticated user to change their password.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *                 description: The user's current password.
 *               newPassword:
 *                 type: string
 *                 description: The new password to be set.
 *     responses:
 *       200:
 *         description: Password updated successfully.
 *       400:
 *         description: Bad request (e.g., incorrect current password).
 *       401:
 *         description: Unauthorized - Token is missing or invalid.
 *       500:
 *         description: Internal server error.
 */
router.put('/change-password', passport.authenticate('jwt', {session: false}), userController.changePassword);

/**
 * @swagger
 * /user:
 *   delete:
 *     summary: Delete the authenticated user
 *     description: Deletes the user based on the ID provided in the JWT token.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User deleted successfully.
 *         content:
 *           application/json:
 *             example:
 *               message: "User with id 1 deleted successfully."
 *       401:
 *         description: Unauthorized - Token is missing or invalid.
 *       404:
 *         description: User not found.
 *       500:
 *         description: Internal server error.
 */
router.delete('/', passport.authenticate('jwt', {session: false}), userController.deleteUser);

module.exports = router;
