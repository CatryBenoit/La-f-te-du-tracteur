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
 *     summary: Gère le placement des événements
 *     tags: [Admin - Carte]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *             properties:
 *               emplacementId:
 *                 type: integer
 *                 nullable: true
 *                 example: 14
 *                 description: |
 *                   ID de l'emplacement (obligatoire sauf pour retrait).
 *                   Null pour retirer l'événement de son emplacement.
 *               eventId:
 *                 type: integer
 *                 example: 25
 *                 description: ID de l'événement à placer (toujours requis)
 *     responses:
 *       200:
 *         description: Succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     eventId:
 *                       type: integer
 *                     emplacementId:
 *                       type: integer
 *                       nullable: true
 *                     previousEmplacement:
 *                       type: integer
 *                       nullable: true
 *                     replacedEvent:
 *                       type: integer
 *                       nullable: true
 *                     unchanged:
 *                       type: boolean
 *       400:
 *         description: Requête invalide
 *       404:
 *         description: Ressource non trouvée
 *       500:
 *         description: Erreur serveur
 */
router.post('/setActivity', mapController.setActivitySurEmplacement);

// Route pour les emplacements vides
/**
 * @swagger
 * /map/getdata/admin/emplacements-vides:
 *   get:
 *     summary: Récupère les emplacements sans événement
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des emplacements disponibles
 */
router.get('/getdata/admin/emplacements-vides', mapController.getEmplacementsVides);

// Route pour les emplacements occupés
/**
 * @swagger
 * /map/getdata/admin/emplacements-occupes:
 *   get:
 *     summary: Récupère les emplacements avec événement
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des emplacements occupés
 */
router.get('/getdata/admin/emplacements-occupes', mapController.getEmplacementsAvecEvents);


// Route pour retirer un événement de son emplacement
/**
 * @swagger
 * /map/remove-event/{eventId}:
 *   delete:
 *     summary: Retire un événement de son emplacement
 *     tags: [Admin - Carte]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Événement retiré avec succès
 *       404:
 *         description: Événement non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.delete('/remove-event/:eventId', mapController.removeEventFromEmplacement);

// Dans ton routeur Express

/**
 * @swagger
 * /map/event/withoutEmplacement:
 *   get:
 *     summary: Récupère les événements sans emplacement
 *     tags: [Admin - Carte]
 *     responses:
 *       200:
 *         description: Liste des événements sans emplacement
 *         schema:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *                 description: Identifiant de l'événement
 *               titre:
 *                 type: string
 *                 description: Titre de l'événement
 *       500:
 *         description: Erreur serveur interne
 *         schema:
 *           type: object
 *           properties:
 *             error:
 *               type: string
 *               description: Message d'erreur détaillé
 */
router.get('/event/withoutEmplacement', mapController.getEventsSansEmplacement);



module.exports = router;


