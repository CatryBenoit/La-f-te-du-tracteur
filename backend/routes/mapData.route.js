const express = require('express');
const mapController = require('../controllers/mapData.controller');

const router = express.Router();
//data carte
router.get('/', mapController.getDataMap);
/**
 * @swagger
 * /api/map/getdata:
 *   get:
 *     description: Récupère les données de la carte pour un utilisateur standard.
 *     tags:
 *       - Carte
 *     responses:
 *       '200':
 *         description: Données récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "emplacement123"
 *                 coords:
 *                   type: object
 *                   properties:
 *                     lat:
 *                       type: number
 *                       example: 48.8566
 *                     lng:
 *                       type: number
 *                       example: 2.3522
 *                 imageUrl:
 *                   type: string
 *                   example: "https://example.com/image.jpg"
 *                 nomActivite:
 *                   type: string
 *                   example: "Réparations"
 *                 description:
 *                   type: string
 *                   example: "Des travaux de réparation en cours."
 *                 imagePopup:
 *                   type: string
 *                   example: "https://example.com/popup-image.jpg"
 *                 type_activite_id:
 *                   type: integer
 *                   example: 1
 *                 provider:
 *                   type: integer
 *                   example: 456
 *       '500':
 *         description: Erreur serveur interne
 */

// Route pour récupérer les données de la carte pour un admin
router.get('/', mapController.getDataMapAdmin);

/**
 * @swagger
 * /api/map/getdata/admin:
 *   get:
 *     description: Récupère les données de la carte pour un administrateur.
 *     tags:
 *       - Carte
 *     responses:
 *       '200':
 *         description: Données récupérées avec succès
 *       '500':
 *         description: Erreur serveur interne
 */

// Route pour définir l'activité sur un emplacement spécifique
router.post('/', mapController.setActivitySurEmplacement);

/**
 * @swagger
 * /api/map/setActivity:
 *   post:
 *     description: Définit l'activité d'un emplacement.
 *     tags:
 *       - Carte
 *     parameters:
 *       - in: body
 *         name: data
 *         description: Données pour définir l'activité sur l'emplacement
 *         schema:
 *           type: object
 *           required:
 *             - emplacementId
 *             - activité
 *           properties:
 *             emplacementId:
 *               type: string
 *               example: "emplacement123"
 *             activité:
 *               type: string
 *               example: "réparations"
 *     responses:
 *       '200':
 *         description: Activité définie avec succès
 *       '400':
 *         description: Mauvaise requête
 *       '500':
 *         description: Erreur serveur interne
 */

module.exports = router;


