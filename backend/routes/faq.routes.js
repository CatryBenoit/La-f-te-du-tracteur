const express = require('express');
const router = express.Router();
const faqController = require('../controllers/faq.controller');

router.get('/faq/types', faqController.getFaqTypes);

/**
 * @swagger
 * /faq/types:
 *   get:
 *     summary: Get all FAQ types
 *     description: Fetches all types of FAQs available.
 *     tags: [FAQ]
 *     responses:
 *       200:
 *         description: Successfully fetched FAQ types
 *       500:
 *         description: Server error
 */

router.get('/faq/categories', faqController.getAllCategories);

/**
 * @swagger
 * /faq/categories:
 *   get:
 *     summary: Get all FAQ categories
 *     description: Fetches all categories of FAQs.
 *     tags: [FAQ]
 *     responses:
 *       200:
 *         description: Successfully fetched FAQ categories
 *       500:
 *         description: Server error
 */

router.get('/faq', faqController.getAllFAQs);

/**
 * @swagger
 * /faq:
 *   get:
 *     summary: Get all FAQs
 *     description: Retrieves all FAQs.
 *     tags: [FAQ]
 *     responses:
 *       200:
 *         description: Successfully fetched FAQs
 *       500:
 *         description: Server error
 */

router.get('/faq/:id', faqController.getFAQById);

/**
 * @swagger
 * /faq/{id}:
 *   get:
 *     summary: Get a specific FAQ
 *     description: Retrieves a specific FAQ by ID.
 *     tags: [FAQ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the FAQ to retrieve
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Successfully fetched FAQ
 *       404:
 *         description: FAQ not found
 *       500:
 *         description: Server error
 */

router.post('/faq', faqController.createFAQ);

/**
 * @swagger
 * /faq:
 *   post:
 *     summary: Create a new FAQ
 *     description: Allows creating a new FAQ.
 *     tags: [FAQ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - answer
 *             properties:
 *               question:
 *                 type: string
 *                 description: The question for the FAQ
 *               answer:
 *                 type: string
 *                 description: The answer to the FAQ
 *     responses:
 *       200:
 *         description: FAQ successfully created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

router.put('/faq/:id', faqController.updateFAQ);

/**
 * @swagger
 * /faq/{id}:
 *   put:
 *     summary: Update an FAQ
 *     description: Updates an existing FAQ by its ID.
 *     tags: [FAQ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the FAQ to update
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - answer
 *             properties:
 *               question:
 *                 type: string
 *                 description: The updated question
 *               answer:
 *                 type: string
 *                 description: The updated answer
 *     responses:
 *       200:
 *         description: FAQ updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: FAQ not found
 *       500:
 *         description: Server error
 */

router.delete('/faq/:id', faqController.deleteFAQ);

/**
 * @swagger
 * /faq/{id}:
 *   delete:
 *     summary: Delete an FAQ
 *     description: Deletes an FAQ by its ID.
 *     tags: [FAQ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the FAQ to delete
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: FAQ deleted successfully
 *       404:
 *         description: FAQ not found
 *       500:
 *         description: Server error
 */

module.exports = router;
