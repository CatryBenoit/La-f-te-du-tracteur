const express = require('express');
const paradeRegistration = require('../controllers/parade.controller');

const router = express.Router();

router.post('/', paradeRegistration.insertParadeRegistration);
/**
 * @swagger
 * /api/parade:
 *   post:
 *     description: Used to insert a new parade registration
 *     tags:
 *       - parade
 *     parameters:
 *       - in: body
 *         name: data
 *         description: data to create a new registration
 *         schema:
 *           type: object
 *           required:
 *             - tractorBrand
 *             - tractorModel
 *             - tractorHorsepower
 *             - userId
 *           properties:
 *             tractorBrand:
 *               type: string
 *               example: Renault
 *             tractorModel:
 *               type: string
 *               example: 1151-4
 *             tractorHorsepower:
 *               type: string
 *               example: 115
 *             userId:
 *               type: integer
 *               example: 23
 *     responses:
 *       '200':
 *         description: Parade registration inserted successfully
 *       '400':
 *         description: Bad request
 *       '500':
 *         description: Internal server error
 */

module.exports = router;
