const express = require("express");
const { subscribeToNewsletter } = require("../controllers/newsletter.controller");

const router = express.Router();
const { sendCustomNewsletter } = require("../controllers/newsletter.controller");
const { unsubscribeFromNewsletter } = require("../controllers/newsletter.controller");

router.post("/send", sendCustomNewsletter);

/**
 * @swagger
 * /newsletter/send:
 *   post:
 *     summary: Send a custom newsletter
 *     description: Sends a custom newsletter to subscribers.
 *     tags: [Newsletter]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               subject:
 *                 type: string
 *                 description: The subject of the newsletter
 *               body:
 *                 type: string
 *                 description: The content of the newsletter
 *     responses:
 *       200:
 *         description: Newsletter sent successfully
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Server error
 */

router.post("/subscribe", subscribeToNewsletter);

/**
 * @swagger
 * /newsletter/subscribe:
 *   post:
 *     summary: Subscribe to the newsletter
 *     description: Allows users to subscribe to the newsletter by providing their email address.
 *     tags: [Newsletter]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 description: The email address of the subscriber
 *     responses:
 *       200:
 *         description: Subscription successful
 *       400:
 *         description: Invalid email
 *       500:
 *         description: Server error
 */

router.get('/unsubscribe', unsubscribeFromNewsletter);

/**
 * @swagger
 * /newsletter/unsubscribe:
 *   get:
 *     summary: Unsubscribe from the newsletter
 *     description: Allows users to unsubscribe from the newsletter.
 *     tags: [Newsletter]
 *     responses:
 *       200:
 *         description: Unsubscription successful
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Server error
 */

module.exports = router;
