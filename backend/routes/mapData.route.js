const express = require('express');
const mapController = require('../controllers/mapData.controller');

const router = express.Router();
//data carte
/**
 * @swagger
 * /map/getdata:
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
router.get('/getdata', mapController.getDataMap);


// Route pour récupérer les emplacement pour un admin
/**
 * @swagger
 * /map/getdata/admin/emplacement:
 *   get:
 *     description: Récupère les données de la carte pour un administrateur.
 *     tags: [Admin - Carte]
 *     responses:
 *       '200':
 *         description: Données récupérées avec succès
 *       '500':
 *         description: Erreur serveur interne
 */
router.get('/getdata/admin/emplacement', mapController.getDataMapAdminEmplacment);


/**
 * @swagger
 * /map/getdata/admin/event:
 *   get:
 *     summary: Récupère tous les événements avec leurs types et providers
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des événements avec leurs types et infos providers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *                   imageUrl:
 *                     type: string
 *                   emplacement_id:
 *                     type: integer
 *                   type:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       label:
 *                         type: string
 *                       image_url:
 *                         type: string
 *                   provider:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       firstName:
 *                         type: string
 *                       lastName:
 *                         type: string
 *                       email:
 *                         type: string
 *       500:
 *         description: Erreur serveur
 */
router.get('/getdata/admin/event', mapController.getDataMapAdminEvent);



// Route pour définir l'activité sur un emplacement spécifique
/**
 * @swagger
 * /map/setActivity:
 *   post:
 *     description: Définit l'activité d'un emplacement.
 *     tags: [Admin - Carte]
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
router.post('/setActivity', mapController.setActivitySurEmplacement);




module.exports = router;


