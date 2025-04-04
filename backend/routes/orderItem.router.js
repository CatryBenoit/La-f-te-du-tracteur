const express = require('express');
const router = express.Router();
const orderItemController = require('../controllers/orderItem.controller');

/**
 * @swagger
 * tags:
 *   name: OrderItems
 *   description: Gestion des articles de commande
 */

/**
 * @swagger
 * /order-items:
 *   post:
 *     summary: Créer un nouvel article de commande
 *     tags: [OrderItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *               - productId
 *               - quantity
 *             properties:
 *               orderId:
 *                 type: integer
 *               productId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Article de commande créé
 *       400:
 *         description: Paramètres manquants
 *       500:
 *         description: Erreur serveur
 */
router.post('/', orderItemController.createOrderItem);

/**
 * @swagger
 * /order-items/{id}:
 *   get:
 *     summary: Obtenir un article de commande par son ID
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Détails de l'article de commande
 *       404:
 *         description: Article non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.get('/:id', orderItemController.getOrderItem);

/**
 * @swagger
 * /order-items/{id}:
 *   put:
 *     summary: Mettre à jour un article de commande
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Article mis à jour
 *       404:
 *         description: Article non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.put('/:id', orderItemController.updateOrderItem);

/**
 * @swagger
 * /order-items/{id}:
 *   delete:
 *     summary: Supprimer un article de commande
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Article supprimé
 *       404:
 *         description: Article non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.delete('/:id', orderItemController.deleteOrderItem);

/**
 * @swagger
 * /order-items/order/{orderId}:
 *   get:
 *     summary: Obtenir tous les articles d'une commande
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: orderId
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Liste des articles de la commande
 *       500:
 *         description: Erreur serveur
 */
router.get('/order/:orderId', orderItemController.getOrderItemsByOrder);

module.exports = router;