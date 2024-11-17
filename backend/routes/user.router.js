const express = require('express');
const userController = require('../controllers/user.controller');
const logMiddleware = require('../middlewares/logMiddleware');

const router = express.Router();

router.post("/", userController.insertUser, logMiddleware);
/**
 * @swagger
 * /api/users:
 *   post:
 *     description: Used to create a new user
 *     tags:
 *       - users
 *     parameters:
 *       - in: body
 *         name: user
 *         description: User data to create a new user
 *         schema:
 *           type: object
 *           required:
 *             - name
 *             - firstName
 *             - password
 *             - mail
 *             - idUserType
 *           properties:
 *             name:
 *               type: string
 *               example: Doe
 *             firstName:
 *               type: string
 *               example: John
 *             password:
 *               type: string
 *               example: password1234
 *             mail:
 *               type: string
 *               example: johndoe@example.com
 *             idUserType:
 *               type: integer
 *               example: 0
 *     responses:
 *       '200':
 *         description: User inserted successfully
 *       '400':
 *         description: Bad request
 *       '500':
 *         description: Internal server error
 */

module.exports = router;
